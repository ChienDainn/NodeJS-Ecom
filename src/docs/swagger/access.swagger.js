/**
 * @openapi
 * components:
 *   schemas:
 *     LoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           example: shop@example.com
 *         password:
 *           type: string
 *           example: "123456"
 *
 *     RefreshTokenRequest:
 *       type: object
 *       required:
 *         - refreshToken
 *       properties:
 *         refreshToken:
 *           type: string
 */

/**
 * @openapi
 * /v1/api/signup:
 *   post:
 *     tags:
 *       - Access
 *     summary: Shop sign up
 *     responses:
 *       201:
 *         description: Sign up successfully
 *       409:
 *         description: Shop already registered
 */

/**
 * @openapi
 * /v1/api/login:
 *   post:
 *     tags:
 *       - Access
 *     summary: Login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successfully
 *       401:
 *         description: Email or password is incorrect
 */

/**
 * @openapi
 * /v1/api/refresh-token:
 *   post:
 *     tags:
 *       - Access
 *     summary: Refresh access token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RefreshTokenRequest'
 *     responses:
 *       200:
 *         description: Refresh token successfully
 *       401:
 *         description: Invalid refresh token
 */
