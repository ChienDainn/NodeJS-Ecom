/**
 * @openapi
 * components:
 *   schemas:
 *     Shop:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: 550e8400-e29b-41d4-a716-446655440000
 *         name:
 *           type: string
 *           example: Shop A
 *         email:
 *           type: string
 *           example: shop@example.com
 *         status:
 *           type: string
 *           enum: [active, inactive]
 *           example: inactive
 *         verify:
 *           type: boolean
 *           example: false
 *         roles:
 *           type: array
 *           items:
 *             type: string
 *           example: []
 *
 *     CreateShopRequest:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *           maxLength: 150
 *           example: Shop A
 *         email:
 *           type: string
 *           format: email
 *           example: shop@example.com
 *         password:
 *           type: string
 *           example: "123456"
 *
 *     SuccessResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *         data:
 *           $ref: '#/components/schemas/Shop'
 *
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Error message
 */
