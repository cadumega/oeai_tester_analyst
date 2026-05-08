# Integration Test Patterns

## API Endpoint Testing

### Pattern: REST API Testing

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../app';
import { setupTestDB, cleanupTestDB } from '../test-utils';

describe('User API', () => {
  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await cleanupTestDB();
  });

  describe('POST /api/users', () => {
    it('should create new user', async () => {
      const userData = {
        email: 'newuser@example.com',
        name: 'New User',
        password: 'SecurePass123!'
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(201);

      expect(response.body).toMatchObject({
        id: expect.any(String),
        email: userData.email,
        name: userData.name
      });
      expect(response.body.password).toBeUndefined();
    });

    it('should reject duplicate email', async () => {
      const userData = { email: 'existing@example.com', name: 'User' };

      await request(app).post('/api/users').send(userData);

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(409);

      expect(response.body.error).toContain('Email already exists');
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({ name: 'No Email' })
        .expect(400);

      expect(response.body.errors).toContainEqual(
        expect.objectContaining({
          field: 'email',
          message: expect.any(String)
        })
      );
    });
  });

  describe('GET /api/users/:id', () => {
    it('should retrieve user by id', async () => {
      const user = await createTestUser();

      const response = await request(app)
        .get(`/api/users/${user.id}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: user.id,
        email: user.email,
        name: user.name
      });
    });

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .get('/api/users/non-existent-id')
        .expect(404);

      expect(response.body.error).toContain('User not found');
    });
  });
});
```

## Database Integration Testing

### Pattern: Repository Testing

```typescript
describe('UserRepository', () => {
  let repository: UserRepository;
  let db: Database;

  beforeAll(async () => {
    db = await createTestDatabase();
    repository = new UserRepository(db);
  });

  afterEach(async () => {
    await db.clear('users');
  });

  afterAll(async () => {
    await db.close();
  });

  it('should create and retrieve user', async () => {
    const userData = {
      email: 'test@example.com',
      name: 'Test User'
    };

    const created = await repository.create(userData);
    expect(created.id).toBeDefined();

    const retrieved = await repository.findById(created.id);
    expect(retrieved).toMatchObject(userData);
  });

  it('should update user', async () => {
    const user = await repository.create({
      email: 'test@example.com',
      name: 'Old Name'
    });

    const updated = await repository.update(user.id, {
      name: 'New Name'
    });

    expect(updated.name).toBe('New Name');
    expect(updated.email).toBe('test@example.com');
  });

  it('should handle transactions', async () => {
    await expect(
      db.transaction(async (trx) => {
        await repository.create({ email: 'user1@example.com' }, trx);
        await repository.create({ email: 'user2@example.com' }, trx);
        throw new Error('Rollback test');
      })
    ).rejects.toThrow();

    const users = await repository.findAll();
    expect(users).toHaveLength(0); // Transaction rolled back
  });
});
```

## External Service Integration

### Pattern: Third-Party API Integration

```typescript
describe('PaymentGateway Integration', () => {
  let gateway: PaymentGateway;
  let mockServer: MockServer;

  beforeAll(async () => {
    mockServer = await startMockServer(8080);
    gateway = new PaymentGateway({
      baseUrl: 'http://localhost:8080',
      apiKey: 'test-key'
    });
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should process successful payment', async () => {
    mockServer.onPost('/charges').reply(200, {
      id: 'ch_123',
      status: 'succeeded',
      amount: 1000
    });

    const result = await gateway.charge({
      amount: 1000,
      currency: 'USD',
      source: 'tok_visa'
    });

    expect(result.status).toBe('succeeded');
    expect(result.id).toBe('ch_123');
  });

  it('should handle declined payments', async () => {
    mockServer.onPost('/charges').reply(402, {
      error: {
        type: 'card_error',
        code: 'card_declined',
        message: 'Your card was declined'
      }
    });

    await expect(
      gateway.charge({
        amount: 1000,
        currency: 'USD',
        source: 'tok_declined'
      })
    ).rejects.toThrow('Your card was declined');
  });

  it('should retry on network errors', async () => {
    let attempts = 0;
    mockServer.onPost('/charges').reply(() => {
      attempts++;
      if (attempts < 3) {
        return [500, { error: 'Internal server error' }];
      }
      return [200, { id: 'ch_123', status: 'succeeded' }];
    });

    const result = await gateway.charge({
      amount: 1000,
      currency: 'USD',
      source: 'tok_visa'
    });

    expect(attempts).toBe(3);
    expect(result.status).toBe('succeeded');
  });
});
```

## Message Queue Integration

### Pattern: Queue Testing

```typescript
describe('OrderQueue', () => {
  let queue: Queue;
  let consumer: Consumer;

  beforeAll(async () => {
    queue = await connectToQueue('test-orders');
  });

  afterEach(async () => {
    await queue.purge();
  });

  afterAll(async () => {
    await queue.close();
  });

  it('should publish and consume messages', async () => {
    const message = { orderId: '123', status: 'pending' };
    const received: any[] = [];

    consumer = await queue.consume((msg) => {
      received.push(msg);
    });

    await queue.publish(message);

    await waitFor(() => received.length > 0, { timeout: 5000 });

    expect(received[0]).toMatchObject(message);
  });

  it('should handle message retries', async () => {
    let attempts = 0;

    consumer = await queue.consume(async (msg) => {
      attempts++;
      if (attempts < 3) {
        throw new Error('Processing failed');
      }
    });

    await queue.publish({ orderId: '123' });

    await waitFor(() => attempts === 3, { timeout: 10000 });

    expect(attempts).toBe(3);
  });
});
```

## Email Service Integration

### Pattern: Email Testing

```typescript
describe('EmailService', () => {
  let emailService: EmailService;
  let testInbox: TestInbox;

  beforeAll(async () => {
    testInbox = await createTestInbox();
    emailService = new EmailService({
      host: 'localhost',
      port: 1025, // MailHog test server
      secure: false
    });
  });

  it('should send welcome email', async () => {
    const user = { email: 'test@example.com', name: 'Test User' };

    await emailService.sendWelcomeEmail(user);

    const emails = await testInbox.getEmails();
    expect(emails).toHaveLength(1);

    const email = emails[0];
    expect(email.to).toBe(user.email);
    expect(email.subject).toContain('Welcome');
    expect(email.html).toContain(user.name);
  });

  it('should handle email delivery failures', async () => {
    const invalidEmail = { email: 'invalid@', name: 'Test' };

    await expect(
      emailService.sendWelcomeEmail(invalidEmail)
    ).rejects.toThrow('Invalid email address');
  });
});
```

## Cache Integration Testing

### Pattern: Redis Cache

```typescript
describe('CacheService', () => {
  let cache: CacheService;

  beforeAll(async () => {
    cache = await connectToCache({
      host: 'localhost',
      port: 6379,
      db: 1 // Test database
    });
  });

  afterEach(async () => {
    await cache.flushAll();
  });

  afterAll(async () => {
    await cache.disconnect();
  });

  it('should store and retrieve data', async () => {
    const key = 'user:123';
    const data = { name: 'Test User', email: 'test@example.com' };

    await cache.set(key, data);
    const retrieved = await cache.get(key);

    expect(retrieved).toEqual(data);
  });

  it('should expire keys', async () => {
    const key = 'session:abc';
    await cache.set(key, { userId: '123' }, { ttl: 1 });

    const immediate = await cache.get(key);
    expect(immediate).toBeDefined();

    await new Promise(resolve => setTimeout(resolve, 1100));

    const expired = await cache.get(key);
    expect(expired).toBeNull();
  });

  it('should handle cache invalidation', async () => {
    await cache.set('user:123', { name: 'User' });
    await cache.set('user:456', { name: 'User 2' });

    await cache.deletePattern('user:*');

    const user1 = await cache.get('user:123');
    const user2 = await cache.get('user:456');

    expect(user1).toBeNull();
    expect(user2).toBeNull();
  });
});
```

## File Storage Integration

### Pattern: S3 Storage Testing

```typescript
describe('StorageService', () => {
  let storage: StorageService;
  let testBucket: string;

  beforeAll(async () => {
    testBucket = 'test-bucket';
    storage = new StorageService({
      bucket: testBucket,
      region: 'us-east-1',
      endpoint: 'http://localhost:9000', // MinIO for testing
      credentials: {
        accessKeyId: 'test',
        secretAccessKey: 'test'
      }
    });

    await storage.createBucket(testBucket);
  });

  afterAll(async () => {
    await storage.deleteBucket(testBucket);
  });

  it('should upload and download file', async () => {
    const key = 'test-file.txt';
    const content = 'Hello, World!';

    await storage.upload(key, Buffer.from(content));

    const downloaded = await storage.download(key);
    expect(downloaded.toString()).toBe(content);
  });

  it('should generate presigned URL', async () => {
    const key = 'private-file.txt';
    await storage.upload(key, Buffer.from('secret'));

    const url = await storage.getPresignedUrl(key, { expiresIn: 3600 });

    expect(url).toMatch(/http:\/\/localhost:9000/);
    expect(url).toContain(key);

    // Verify URL works
    const response = await fetch(url);
    expect(response.ok).toBe(true);
  });
});
```

## Multi-Service Integration

### Pattern: Complete Flow Testing

```typescript
describe('Order Processing Flow', () => {
  let app: TestApp;
  let db: Database;
  let queue: Queue;
  let paymentGateway: MockPaymentGateway;

  beforeAll(async () => {
    db = await setupTestDatabase();
    queue = await connectToQueue('test-orders');
    paymentGateway = new MockPaymentGateway();

    app = await createTestApp({
      db,
      queue,
      paymentGateway
    });
  });

  afterAll(async () => {
    await cleanupAll([app, db, queue]);
  });

  it('should complete order end-to-end', async () => {
    // 1. Create order via API
    const orderResponse = await request(app)
      .post('/api/orders')
      .send({
        items: [{ productId: 'prod-1', quantity: 2 }],
        customerId: 'cust-123'
      })
      .expect(201);

    const orderId = orderResponse.body.id;

    // 2. Process payment
    paymentGateway.mockSuccessfulCharge();

    await request(app)
      .post(`/api/orders/${orderId}/pay`)
      .send({ paymentMethod: 'card_123' })
      .expect(200);

    // 3. Verify order status in database
    const order = await db.orders.findById(orderId);
    expect(order.status).toBe('paid');

    // 4. Verify fulfillment message sent to queue
    const messages = await queue.getMessages();
    expect(messages).toContainEqual(
      expect.objectContaining({
        orderId,
        action: 'fulfill'
      })
    );

    // 5. Verify email sent
    const emails = await app.testInbox.getEmails();
    expect(emails).toContainEqual(
      expect.objectContaining({
        to: expect.any(String),
        subject: expect.stringContaining('Order Confirmation')
      })
    );
  });
});
```

## Best Practices

1. **Isolated Test Environment**: Use separate databases, queues, etc.
2. **Clean State**: Reset state before/after each test
3. **Real Dependencies**: Test with actual services when possible
4. **Mock External APIs**: Use tools like MSW, WireMock
5. **Test Transactions**: Verify rollback behavior
6. **Error Scenarios**: Test network failures, timeouts
7. **Performance**: Monitor slow integration tests
8. **CI/CD Ready**: Ensure tests run in CI environment
