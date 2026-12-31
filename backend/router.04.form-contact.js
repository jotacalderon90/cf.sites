import controlador from './lib/04.form-contact/controller.js';

export default {
  /**
   * @swagger
   * /api/www/form-contact:
   *   post:
   *     tags:
   *       - Form Contact
   *     summary: Recibe formulario de contacto
   *     description: Recibe formulario de contacto
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *             additionalProperties: true
   *             properties:
   *               email:
   *                 type: string
   *               subject:
   *                 type: string
   *               message:
   *                 type: string
   *               template:
   *                 type: string
   *               g-recaptcha-response:
   *                 type: string
   *                 description: Requerido en producción cuando RECAPTCHA_PRIVATE está configurado
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   */
  //@route('/api/www/form-contact')
  //@method(['post'])
  form_contact: controlador.form_contact,
};
