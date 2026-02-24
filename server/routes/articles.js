const router = require('express').Router();
const Article = require('../models/Article');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

/**
 * @swagger
 * /api/articles:
 *   get:
 *     tags: [Articles]
 *     summary: List articles
 *     description: |
 *       Returns a paginated list of articles, optionally filtered by category,
 *       featured status, or breaking status. Articles are sorted by `publishedAt`
 *       descending (newest first). Each article's `category` field is populated
 *       with `name` and `slug`.
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category ObjectId
 *         example: 699d2a2a7fa42c06799a0395
 *       - in: query
 *         name: featured
 *         schema:
 *           type: string
 *           enum: ['true']
 *         description: Set to `true` to return only featured articles
 *       - in: query
 *         name: breaking
 *         schema:
 *           type: string
 *           enum: ['true']
 *         description: Set to `true` to return only breaking news articles
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number (1-indexed)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of articles per page
 *     responses:
 *       200:
 *         description: Paginated article list
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ArticleListResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', async (req, res) => {
  try {
    const { category, featured, breaking, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (featured === 'true') filter.isFeatured = true;
    if (breaking === 'true') filter.isBreaking = true;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [articles, total] = await Promise.all([
      Article.find(filter)
        .populate('category', 'name slug')
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Article.countDocuments(filter)
    ]);

    res.json({
      articles,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /api/articles/{slug}:
 *   get:
 *     tags: [Articles]
 *     summary: Get article by slug
 *     description: |
 *       Returns a single article by its URL slug. The `category` field is
 *       populated with `name` and `slug`. Use this for the article detail page.
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Article URL slug
 *         example: "విశాఖపట్నంలో-కొత్త-ఐటీ-హబ్-1708746826000"
 *     responses:
 *       200:
 *         description: Article detail
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Article'
 *       404:
 *         description: Article not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "వార్త కనుగొనబడలేదు"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:slug', async (req, res) => {
  try {
    const article = await Article.findOne({ slug: req.params.slug }).populate('category', 'name slug');
    if (!article) return res.status(404).json({ message: 'వార్త కనుగొనబడలేదు' });
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /api/articles:
 *   post:
 *     tags: [Articles]
 *     summary: Create a new article
 *     description: |
 *       Creates a new news article. Requires admin authentication.
 *       Send as `multipart/form-data` if uploading an image, or
 *       `application/json` without an image. The slug is auto-generated
 *       from the title if not provided.
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/ArticleCreateRequest'
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "హైదరాబాద్ మెట్రో రైలు కొత్త మార్గం ప్రారంభం"
 *               summary:
 *                 type: string
 *                 example: "హైదరాబాద్ మెట్రో రైలు కొత్త మార్గం ప్రారంభమైంది."
 *               content:
 *                 type: string
 *                 example: "హైదరాబాద్ మెట్రో రైలు కొత్త మార్గం ప్రారంభమైంది. ఈ మార్గం రాయదుర్గం నుండి శంషాబాద్ విమానాశ్రయం వరకు ఉంటుంది."
 *               category:
 *                 type: string
 *                 example: "699d2a2a7fa42c06799a0396"
 *               isFeatured:
 *                 type: boolean
 *                 default: false
 *               isBreaking:
 *                 type: boolean
 *                 default: false
 *               author:
 *                 type: string
 *                 default: "సూర్య న్యూస్"
 *             required: [title, summary, content, category]
 *     responses:
 *       201:
 *         description: Article created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Article'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized - invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "అధికారం లేదు"
 */
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.image = '/uploads/' + req.file.filename;
    }
    if (!data.slug) {
      data.slug = data.title
        .replace(/[^\w\s\u0C00-\u0C7F]/g, '')
        .replace(/\s+/g, '-')
        .toLowerCase() + '-' + Date.now();
    }
    const article = await Article.create(data);
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /api/articles/{id}:
 *   put:
 *     tags: [Articles]
 *     summary: Update an article
 *     description: |
 *       Updates an existing article by MongoDB ObjectId. Requires admin
 *       authentication. Send as `multipart/form-data` to replace the image,
 *       or `application/json` to update text fields only. Only include
 *       the fields you want to change.
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Article MongoDB ObjectId
 *         example: "699d2a2a7fa42c06799a03a0"
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/ArticleCreateRequest'
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               summary:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *               isFeatured:
 *                 type: boolean
 *               isBreaking:
 *                 type: boolean
 *               author:
 *                 type: string
 *     responses:
 *       200:
 *         description: Article updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Article'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Article not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "వార్త కనుగొనబడలేదు"
 */
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.image = '/uploads/' + req.file.filename;
    }
    const article = await Article.findByIdAndUpdate(req.params.id, data, { new: true }).populate('category', 'name slug');
    if (!article) return res.status(404).json({ message: 'వార్త కనుగొనబడలేదు' });
    res.json(article);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /api/articles/{id}:
 *   delete:
 *     tags: [Articles]
 *     summary: Delete an article
 *     description: Permanently deletes an article by its MongoDB ObjectId. Requires admin authentication.
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Article MongoDB ObjectId
 *         example: "699d2a2a7fa42c06799a03a0"
 *     responses:
 *       200:
 *         description: Article deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessMessage'
 *             example:
 *               message: "వార్త తొలగించబడింది"
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: 'వార్త తొలగించబడింది' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
