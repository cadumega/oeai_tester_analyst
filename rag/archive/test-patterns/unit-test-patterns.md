# Unit Test Patterns

## Pure Function Testing

### Pattern: AAA (Arrange-Act-Assert)

```typescript
describe('calculateTotal', () => {
  it('should calculate total with tax', () => {
    // Arrange
    const items = [
      { price: 10, quantity: 2 },
      { price: 5, quantity: 1 }
    ];
    const taxRate = 0.1;

    // Act
    const result = calculateTotal(items, taxRate);

    // Assert
    expect(result).toBe(27.5); // (20 + 5) * 1.1
  });
});
```

### Pattern: Edge Cases

```typescript
describe('divide', () => {
  it('should divide two positive numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  it('should handle zero dividend', () => {
    expect(divide(0, 5)).toBe(0);
  });

  it('should throw error for zero divisor', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });

  it('should handle negative numbers', () => {
    expect(divide(-10, 2)).toBe(-5);
    expect(divide(10, -2)).toBe(-5);
    expect(divide(-10, -2)).toBe(5);
  });

  it('should handle floating point precision', () => {
    expect(divide(1, 3)).toBeCloseTo(0.333, 3);
  });
});
```

## Async Function Testing

### Pattern: Promise-based

```typescript
describe('fetchUser', () => {
  it('should fetch user data', async () => {
    const userId = '123';
    const user = await fetchUser(userId);

    expect(user).toMatchObject({
      id: userId,
      name: expect.any(String),
      email: expect.stringContaining('@')
    });
  });

  it('should handle network errors', async () => {
    await expect(fetchUser('invalid'))
      .rejects
      .toThrow('User not found');
  });

  it('should timeout for slow requests', async () => {
    await expect(fetchUser('slow-user'))
      .rejects
      .toThrow('Request timeout');
  }, 5000);
});
```

## Mock Testing

### Pattern: Dependency Injection

```typescript
describe('OrderService', () => {
  let orderService: OrderService;
  let mockPaymentGateway: jest.Mock;
  let mockEmailService: jest.Mock;

  beforeEach(() => {
    mockPaymentGateway = jest.fn();
    mockEmailService = jest.fn();

    orderService = new OrderService(
      mockPaymentGateway,
      mockEmailService
    );
  });

  it('should process order and send confirmation', async () => {
    mockPaymentGateway.mockResolvedValue({ success: true, transactionId: 'txn-123' });
    mockEmailService.mockResolvedValue({ sent: true });

    const order = { items: [...], total: 100 };
    const result = await orderService.processOrder(order);

    expect(mockPaymentGateway).toHaveBeenCalledWith({
      amount: 100,
      currency: 'USD'
    });
    expect(mockEmailService).toHaveBeenCalledWith(
      expect.objectContaining({
        to: order.customerEmail,
        subject: 'Order Confirmation'
      })
    );
    expect(result.status).toBe('completed');
  });
});
```

## Error Handling Patterns

### Pattern: Try-Catch Validation

```typescript
describe('parseJSON', () => {
  it('should parse valid JSON', () => {
    const json = '{"name": "John"}';
    const result = parseJSON(json);
    expect(result).toEqual({ name: 'John' });
  });

  it('should return error for invalid JSON', () => {
    const json = '{invalid}';
    const result = parseJSON(json);

    expect(result.success).toBe(false);
    expect(result.error).toContain('Invalid JSON');
  });

  it('should handle null input', () => {
    expect(() => parseJSON(null)).toThrow('Input cannot be null');
  });
});
```

## Data Validation Patterns

### Pattern: Boundary Value Analysis

```typescript
describe('validateAge', () => {
  it('should accept valid ages', () => {
    expect(validateAge(18)).toBe(true);
    expect(validateAge(65)).toBe(true);
    expect(validateAge(25)).toBe(true);
  });

  it('should reject ages below minimum', () => {
    expect(validateAge(17)).toBe(false);
    expect(validateAge(0)).toBe(false);
    expect(validateAge(-1)).toBe(false);
  });

  it('should reject ages above maximum', () => {
    expect(validateAge(121)).toBe(false);
    expect(validateAge(150)).toBe(false);
  });

  it('should handle boundary values', () => {
    expect(validateAge(18)).toBe(true);  // Min boundary
    expect(validateAge(120)).toBe(true); // Max boundary
  });
});
```

## Snapshot Testing

### Pattern: Component Output

```typescript
describe('generateReport', () => {
  it('should match snapshot for standard report', () => {
    const data = { sales: 1000, expenses: 500 };
    const report = generateReport(data);

    expect(report).toMatchSnapshot();
  });

  it('should match inline snapshot', () => {
    const summary = generateSummary({ total: 100 });

    expect(summary).toMatchInlineSnapshot(`
      "Total: $100.00
       Status: Completed"
    `);
  });
});
```

## Parameterized Testing

### Pattern: Test Each

```typescript
describe('isValidEmail', () => {
  it.each([
    ['valid@example.com', true],
    ['user.name@example.co.uk', true],
    ['user+tag@example.com', true],
    ['invalid', false],
    ['@example.com', false],
    ['user@', false],
    ['', false]
  ])('should validate "%s" as %s', (email, expected) => {
    expect(isValidEmail(email)).toBe(expected);
  });
});
```

## Test Data Builders

### Pattern: Factory Functions

```typescript
function createTestUser(overrides = {}) {
  return {
    id: '123',
    name: 'Test User',
    email: 'test@example.com',
    role: 'user',
    createdAt: new Date('2024-01-01'),
    ...overrides
  };
}

describe('UserService', () => {
  it('should update user profile', () => {
    const user = createTestUser({ role: 'admin' });
    const result = updateProfile(user, { name: 'New Name' });

    expect(result.name).toBe('New Name');
    expect(result.role).toBe('admin'); // unchanged
  });
});
```

## Setup and Teardown

### Pattern: Isolated Test State

```typescript
describe('DatabaseService', () => {
  let db: Database;
  let testData: TestData;

  beforeAll(async () => {
    db = await connectToDatabase();
  });

  beforeEach(async () => {
    testData = await seedTestData(db);
  });

  afterEach(async () => {
    await cleanupTestData(db, testData);
  });

  afterAll(async () => {
    await db.close();
  });

  it('should create record', async () => {
    const record = await db.create({ name: 'Test' });
    expect(record.id).toBeDefined();
  });
});
```

## Tags and Organization

### Pattern: Test Categorization

```typescript
describe('PaymentService', () => {
  describe('Unit Tests', () => {
    it('should calculate fees', () => {
      // ...
    });
  });

  describe('Integration Tests', () => {
    it('should process payment with gateway', async () => {
      // ...
    });
  });

  describe('Edge Cases', () => {
    it('should handle concurrent payments', async () => {
      // ...
    });
  });
});
```

## Best Practices

1. **One Assertion Per Test** (when possible)
2. **Clear Test Names**: Describe what and expected outcome
3. **Isolated Tests**: No shared state between tests
4. **Fast Tests**: Unit tests should run in milliseconds
5. **Deterministic**: Same input always produces same output
6. **No External Dependencies**: Mock APIs, databases, etc.
7. **Test Behavior, Not Implementation**
