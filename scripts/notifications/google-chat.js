#!/usr/bin/env node

/**
 * Google Chat Notification Script
 * Sends formatted notifications to Google Chat via webhook
 */

const https = require('https');
const url = require('url');

// Get webhook URL from environment
const WEBHOOK_URL = process.env.GOOGLE_CHAT_WEBHOOK_URL;

if (!WEBHOOK_URL) {
  console.error('Error: GOOGLE_CHAT_WEBHOOK_URL environment variable is not set');
  process.exit(1);
}

/**
 * Send a message to Google Chat
 */
async function sendMessage(card) {
  return new Promise((resolve, reject) => {
    const parsedUrl = url.parse(WEBHOOK_URL);
    const options = {
      hostname: parsedUrl.hostname,
      path: parsedUrl.path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log('✅ Notification sent successfully');
          resolve(data);
        } else {
          console.error(`❌ Failed to send notification: ${res.statusCode}`);
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', (error) => {
      console.error('❌ Error sending notification:', error);
      reject(error);
    });

    req.write(JSON.stringify({ cards: [card] }));
    req.end();
  });
}

/**
 * Test failure notification
 */
function createTestFailureCard(data) {
  return {
    header: {
      title: '🔴 Test Failure Detected',
      subtitle: data.testFile || 'Unknown file',
      imageUrl: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      imageStyle: 'IMAGE',
    },
    sections: [
      {
        widgets: [
          {
            keyValue: {
              topLabel: 'Test Name',
              content: data.testName || 'Unknown test',
              contentMultiline: true,
            },
          },
          {
            keyValue: {
              topLabel: 'Error',
              content: data.error || 'No error message',
              contentMultiline: true,
            },
          },
          {
            keyValue: {
              topLabel: 'File',
              content: `${data.testFile}:${data.line || 'unknown'}`,
            },
          },
          {
            keyValue: {
              topLabel: 'Duration',
              content: data.duration || 'N/A',
            },
          },
          {
            textParagraph: {
              text: data.stackTrace
                ? `<b>Stack Trace:</b><br><font size="1"><code>${data.stackTrace.substring(
                    0,
                    500
                  )}...</code></font>`
                : '',
            },
          },
          {
            buttons: [
              {
                textButton: {
                  text: 'View Full Report',
                  onClick: {
                    openLink: {
                      url: data.reportUrl || 'https://github.com',
                    },
                  },
                },
              },
              ...(data.videoUrl
                ? [
                    {
                      textButton: {
                        text: 'View Video',
                        onClick: {
                          openLink: {
                            url: data.videoUrl,
                          },
                        },
                      },
                    },
                  ]
                : []),
            ],
          },
        ],
      },
    ],
  };
}

/**
 * Test success notification
 */
function createTestSuccessCard(data) {
  const coverageIcon =
    data.coverage >= 80 ? '🟢' : data.coverage >= 60 ? '🟡' : '🔴';

  return {
    header: {
      title: '🟢 Tests Passed Successfully',
      subtitle: `${data.totalTests || 0} tests completed`,
      imageUrl: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      imageStyle: 'IMAGE',
    },
    sections: [
      {
        widgets: [
          {
            keyValue: {
              topLabel: 'Total Tests',
              content: `${data.totalTests || 0}`,
              icon: 'DESCRIPTION',
            },
          },
          {
            keyValue: {
              topLabel: 'Duration',
              content: data.duration || 'N/A',
              icon: 'CLOCK',
            },
          },
          {
            keyValue: {
              topLabel: 'Coverage',
              content: `${coverageIcon} ${data.coverage || 0}%`,
              icon: 'STAR',
            },
          },
          {
            keyValue: {
              topLabel: 'Branch',
              content: data.branch || 'unknown',
            },
          },
          {
            buttons: [
              {
                textButton: {
                  text: 'View Report',
                  onClick: {
                    openLink: {
                      url: data.reportUrl || 'https://github.com',
                    },
                  },
                },
              },
            ],
          },
        ],
      },
    ],
  };
}

/**
 * Coverage drop notification
 */
function createCoverageDropCard(data) {
  return {
    header: {
      title: '⚠️ Coverage Drop Detected',
      subtitle: `Coverage decreased by ${data.dropPercentage}%`,
      imageUrl: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      imageStyle: 'IMAGE',
    },
    sections: [
      {
        widgets: [
          {
            keyValue: {
              topLabel: 'Previous Coverage',
              content: `${data.previousCoverage}%`,
              icon: 'BOOKMARK',
            },
          },
          {
            keyValue: {
              topLabel: 'Current Coverage',
              content: `${data.currentCoverage}%`,
              icon: 'BOOKMARK',
            },
          },
          {
            keyValue: {
              topLabel: 'Drop',
              content: `-${data.dropPercentage}%`,
              icon: 'DESCRIPTION',
            },
          },
          {
            textParagraph: {
              text: `<b>Uncovered files:</b><br>${
                data.uncoveredFiles
                  ? data.uncoveredFiles.map((f) => `• ${f}`).join('<br>')
                  : 'None'
              }`,
            },
          },
          {
            buttons: [
              {
                textButton: {
                  text: 'View Coverage Report',
                  onClick: {
                    openLink: {
                      url: data.reportUrl || 'https://github.com',
                    },
                  },
                },
              },
            ],
          },
        ],
      },
    ],
  };
}

/**
 * Bug detected notification
 */
function createBugDetectedCard(data) {
  const severityIcon = {
    critical: '🔴',
    high: '🟠',
    medium: '🟡',
    low: '🟢',
  };

  return {
    header: {
      title: `${severityIcon[data.severity] || '🔴'} Bug Detected - ${
        data.severity?.toUpperCase() || 'UNKNOWN'
      }`,
      subtitle: data.title || 'Bug detected in system',
      imageUrl: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      imageStyle: 'IMAGE',
    },
    sections: [
      {
        widgets: [
          {
            keyValue: {
              topLabel: 'Severity',
              content: (data.severity || 'unknown').toUpperCase(),
            },
          },
          {
            keyValue: {
              topLabel: 'Location',
              content: data.location || 'Unknown',
              contentMultiline: true,
            },
          },
          {
            keyValue: {
              topLabel: 'Affected Users',
              content: data.affectedUsers || 'Unknown',
            },
          },
          {
            textParagraph: {
              text: `<b>Description:</b><br>${data.description || 'No description'}`,
            },
          },
          {
            textParagraph: {
              text: data.stackTrace
                ? `<b>Stack Trace:</b><br><font size="1"><code>${data.stackTrace.substring(
                    0,
                    400
                  )}...</code></font>`
                : '',
            },
          },
          {
            buttons: [
              {
                textButton: {
                  text: 'View Details',
                  onClick: {
                    openLink: {
                      url: data.detailsUrl || 'https://github.com',
                    },
                  },
                },
              },
              {
                textButton: {
                  text: 'Create Issue',
                  onClick: {
                    openLink: {
                      url: data.createIssueUrl || 'https://github.com',
                    },
                  },
                },
              },
            ],
          },
        ],
      },
    ],
  };
}

/**
 * Deployment notification
 */
function createDeploymentCard(data) {
  const statusIcon = data.status === 'success' ? '🟢' : '🔴';
  const statusText = data.status === 'success' ? 'Successful' : 'Failed';

  return {
    header: {
      title: `${statusIcon} Deployment ${statusText}`,
      subtitle: `${data.environment || 'production'} environment`,
      imageUrl: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      imageStyle: 'IMAGE',
    },
    sections: [
      {
        widgets: [
          {
            keyValue: {
              topLabel: 'Environment',
              content: (data.environment || 'production').toUpperCase(),
            },
          },
          {
            keyValue: {
              topLabel: 'Version',
              content: data.version || 'unknown',
            },
          },
          {
            keyValue: {
              topLabel: 'Deployed By',
              content: data.deployedBy || 'unknown',
            },
          },
          {
            keyValue: {
              topLabel: 'Deployment Time',
              content: data.timestamp || new Date().toISOString(),
            },
          },
          ...(data.status === 'success'
            ? [
                {
                  textParagraph: {
                    text: `<b>✅ Post-deployment checks:</b><br>${
                      data.checks
                        ? data.checks.map((c) => `• ${c}`).join('<br>')
                        : '• All systems operational'
                    }`,
                  },
                },
              ]
            : [
                {
                  textParagraph: {
                    text: `<b>❌ Error:</b><br>${data.error || 'Unknown error'}`,
                  },
                },
              ]),
          {
            buttons: [
              {
                textButton: {
                  text: 'View Deployment',
                  onClick: {
                    openLink: {
                      url: data.deploymentUrl || 'https://github.com',
                    },
                  },
                },
              },
            ],
          },
        ],
      },
    ],
  };
}

// CLI usage
const notificationType = process.argv[2];
const dataArg = process.argv[3];

if (!notificationType) {
  console.error('Usage: node google-chat.js <type> <json-data>');
  console.error('Types: test-failure, test-success, coverage-drop, bug-detected, deployment');
  process.exit(1);
}

let data = {};
if (dataArg) {
  try {
    data = JSON.parse(dataArg);
  } catch (error) {
    console.error('Error parsing JSON data:', error);
    process.exit(1);
  }
}

let card;
switch (notificationType) {
  case 'test-failure':
    card = createTestFailureCard(data);
    break;
  case 'test-success':
    card = createTestSuccessCard(data);
    break;
  case 'coverage-drop':
    card = createCoverageDropCard(data);
    break;
  case 'bug-detected':
    card = createBugDetectedCard(data);
    break;
  case 'deployment':
    card = createDeploymentCard(data);
    break;
  default:
    console.error(`Unknown notification type: ${notificationType}`);
    process.exit(1);
}

sendMessage(card).catch((error) => {
  console.error('Failed to send notification:', error);
  process.exit(1);
});

module.exports = {
  sendMessage,
  createTestFailureCard,
  createTestSuccessCard,
  createCoverageDropCard,
  createBugDetectedCard,
  createDeploymentCard,
};
