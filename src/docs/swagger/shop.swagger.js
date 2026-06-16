/**
 * @openapi
 * /v1/api/shop/{shopId}:
 *   get:
 *     tags:
 *       - Shop
 *     summary: Get shop by ID
 *     servers:
 *       - url: http://localhost:3055
 *         description: Base server
 *     parameters:
 *       - in: path
 *         name: shopId
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Get shop successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Get shop successfully
 *                 metadata:
 *                   type: object
 *                   properties:
 *                     shop:
 *                       $ref: '#/components/schemas/Shop'
 *       404:
 *         description: Shop not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
