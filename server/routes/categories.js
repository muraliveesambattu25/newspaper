const router = require('express').Router();
const Category = require('../models/Category');
const auth = require('../middleware/auth');

/**
 * @swagger
 * /api/categories:
 *   get:
 *     tags: [Categories]
 *     summary: List all categories
 *     description: |
 *       Returns all news categories sorted by `order` ascending.
 *       Used to build the navigation menu and category filter dropdowns.
 *       This endpoint is public (no authentication required).
 *     responses:
 *       200:
 *         description: Array of categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 *             example:
 *               - _id: "699d2a2a7fa42c06799a0395"
 *                 name: "ఆంధ్రప్రదేశ్"
 *                 slug: "andhra-pradesh"
 *                 order: 1
 *                 createdAt: "2026-02-24T04:33:46.481Z"
 *                 updatedAt: "2026-02-24T04:33:46.481Z"
 *               - _id: "699d2a2a7fa42c06799a0396"
 *                 name: "తెలంగాణ"
 *                 slug: "telangana"
 *                 order: 2
 *                 createdAt: "2026-02-24T04:33:46.481Z"
 *                 updatedAt: "2026-02-24T04:33:46.481Z"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ order: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /api/categories:
 *   post:
 *     tags: [Categories]
 *     summary: Create a new category
 *     description: |
 *       Creates a new news category. Requires admin authentication.
 *       Both `name` (Telugu) and `slug` (English, URL-friendly) are required
 *       and must be unique across all categories.
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryCreateRequest'
 *           example:
 *             name: "రాజకీయం"
 *             slug: "politics"
 *             order: 10
 *     responses:
 *       201:
 *         description: Category created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: Validation error (e.g. duplicate name or slug)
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
 */
router.post('/', auth, async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /api/categories/{id}:
 *   put:
 *     tags: [Categories]
 *     summary: Update a category
 *     description: |
 *       Updates an existing category by MongoDB ObjectId. Requires admin
 *       authentication. Only include the fields you want to change.
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Category MongoDB ObjectId
 *         example: "699d2a2a7fa42c06799a0395"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Category name in Telugu
 *                 example: "ఆంధ్రప్రదేశ్ వార్తలు"
 *               slug:
 *                 type: string
 *                 description: URL-friendly slug
 *                 example: "ap-news"
 *               order:
 *                 type: integer
 *                 description: Display order
 *                 example: 1
 *     responses:
 *       200:
 *         description: Category updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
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
 *         description: Category not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "కేటగిరీ కనుగొనబడలేదు"
 */
router.put('/:id', auth, async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ message: 'కేటగిరీ కనుగొనబడలేదు' });
    res.json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /api/categories/{id}:
 *   delete:
 *     tags: [Categories]
 *     summary: Delete a category
 *     description: |
 *       Permanently deletes a category by its MongoDB ObjectId. Requires admin
 *       authentication. **Warning:** Articles referencing this category will
 *       retain a dangling reference. Remove or reassign articles first.
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Category MongoDB ObjectId
 *         example: "699d2a2a7fa42c06799a0395"
 *     responses:
 *       200:
 *         description: Category deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessMessage'
 *             example:
 *               message: "కేటగిరీ తొలగించబడింది"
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
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'కేటగిరీ తొలగించబడింది' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
