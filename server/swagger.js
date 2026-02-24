const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'సూర్య న్యూస్ API',
      version: '1.0.0',
      description:
        'RESTful API for the Surya Telugu Newspaper website. Provides endpoints for managing articles, categories, and admin authentication.',
      contact: {
        name: 'Surya News',
        url: 'http://localhost:3000'
      }
    },
    servers: [
      {
        url: 'http://localhost:5001',
        description: 'Development server'
      }
    ],
    tags: [
      { name: 'Auth', description: 'Admin authentication' },
      { name: 'Articles', description: 'News article CRUD operations' },
      { name: 'Categories', description: 'Category management' }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter the JWT token obtained from POST /api/auth/login'
        }
      },
      schemas: {
        Article: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'MongoDB ObjectId',
              example: '699d2a2a7fa42c06799a03a0'
            },
            title: {
              type: 'string',
              description: 'Article headline (Telugu)',
              example: 'విశాఖపట్నంలో కొత్త ఐటీ హబ్ ఏర్పాటుకు ప్రభుత్వం ఆమోదం'
            },
            slug: {
              type: 'string',
              description: 'URL-friendly slug (auto-generated from title)',
              example: 'విశాఖపట్నంలో-కొత్త-ఐటీ-హబ్-1708746826000'
            },
            content: {
              type: 'string',
              description: 'Full article body text',
              example: 'ఆంధ్రప్రదేశ్ ప్రభుత్వం విశాఖపట్నంలో కొత్త ఐటీ హబ్ ఏర్పాటు చేయనున్నట్లు ప్రకటించింది...'
            },
            summary: {
              type: 'string',
              description: 'Short summary displayed in listings',
              example: 'ఆంధ్రప్రదేశ్ ప్రభుత్వం విశాఖపట్నంలో కొత్త ఐటీ హబ్ ఏర్పాటు చేయనున్నట్లు ప్రకటించింది.'
            },
            image: {
              type: 'string',
              description: 'Image path (relative to server root)',
              example: '/uploads/1708746826000-123456789.jpg'
            },
            category: {
              oneOf: [
                { type: 'string', description: 'Category ObjectId (when not populated)' },
                { $ref: '#/components/schemas/CategoryPopulated' }
              ],
              description: 'Category reference (ObjectId or populated object)'
            },
            isFeatured: {
              type: 'boolean',
              description: 'Whether article appears in the featured hero section',
              default: false
            },
            isBreaking: {
              type: 'boolean',
              description: 'Whether article appears in the breaking news ticker',
              default: false
            },
            author: {
              type: 'string',
              description: 'Author name',
              default: 'సూర్య న్యూస్'
            },
            publishedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Publication date'
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          },
          required: ['title', 'slug', 'content', 'summary', 'category']
        },
        ArticleCreateRequest: {
          type: 'object',
          properties: {
            title: {
              type: 'string',
              description: 'Article headline (Telugu)',
              example: 'హైదరాబాద్ మెట్రో రైలు కొత్త మార్గం ప్రారంభం'
            },
            summary: {
              type: 'string',
              description: 'Short summary',
              example: 'హైదరాబాద్ మెట్రో రైలు కొత్త మార్గం ప్రారంభమైంది.'
            },
            content: {
              type: 'string',
              description: 'Full article body',
              example: 'హైదరాబాద్ మెట్రో రైలు కొత్త మార్గం ప్రారంభమైంది. ఈ మార్గం రాయదుర్గం నుండి శంషాబాద్ విమానాశ్రయం వరకు ఉంటుంది.'
            },
            category: {
              type: 'string',
              description: 'Category ObjectId',
              example: '699d2a2a7fa42c06799a0396'
            },
            isFeatured: {
              type: 'boolean',
              default: false
            },
            isBreaking: {
              type: 'boolean',
              default: false
            },
            author: {
              type: 'string',
              default: 'సూర్య న్యూస్'
            },
            image: {
              type: 'string',
              format: 'binary',
              description: 'Article image file (jpeg, jpg, png, gif, webp; max 5MB)'
            }
          },
          required: ['title', 'summary', 'content', 'category']
        },
        ArticleListResponse: {
          type: 'object',
          properties: {
            articles: {
              type: 'array',
              items: { $ref: '#/components/schemas/Article' }
            },
            total: {
              type: 'integer',
              description: 'Total matching articles',
              example: 22
            },
            page: {
              type: 'integer',
              description: 'Current page number',
              example: 1
            },
            pages: {
              type: 'integer',
              description: 'Total pages available',
              example: 3
            }
          }
        },
        Category: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '699d2a2a7fa42c06799a0395'
            },
            name: {
              type: 'string',
              description: 'Category name in Telugu',
              example: 'ఆంధ్రప్రదేశ్'
            },
            slug: {
              type: 'string',
              description: 'URL-friendly slug',
              example: 'andhra-pradesh'
            },
            order: {
              type: 'integer',
              description: 'Display order in navigation (ascending)',
              example: 1
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          },
          required: ['name', 'slug']
        },
        CategoryPopulated: {
          type: 'object',
          description: 'Category fields included when populated in article responses',
          properties: {
            _id: { type: 'string', example: '699d2a2a7fa42c06799a0395' },
            name: { type: 'string', example: 'ఆంధ్రప్రదేశ్' },
            slug: { type: 'string', example: 'andhra-pradesh' }
          }
        },
        CategoryCreateRequest: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              description: 'Category name in Telugu',
              example: 'రాజకీయం'
            },
            slug: {
              type: 'string',
              description: 'URL-friendly slug (English)',
              example: 'politics'
            },
            order: {
              type: 'integer',
              description: 'Display order in navigation',
              example: 10
            }
          },
          required: ['name', 'slug']
        },
        LoginRequest: {
          type: 'object',
          properties: {
            username: {
              type: 'string',
              example: 'admin'
            },
            password: {
              type: 'string',
              example: 'admin123'
            }
          },
          required: ['username', 'password']
        },
        LoginResponse: {
          type: 'object',
          properties: {
            token: {
              type: 'string',
              description: 'JWT token (valid for 7 days)',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
            },
            user: {
              type: 'object',
              properties: {
                id: { type: 'string', example: '699d2a2a7fa42c06799a03bf' },
                username: { type: 'string', example: 'admin' },
                role: { type: 'string', enum: ['admin', 'editor'], example: 'admin' }
              }
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error description (may be in Telugu)',
              example: 'వార్త కనుగొనబడలేదు'
            }
          }
        },
        SuccessMessage: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'వార్త తొలగించబడింది'
            }
          }
        }
      }
    }
  },
  apis: [path.join(__dirname, 'routes', '*.js')]
};

module.exports = swaggerJsdoc(options);
