import controlador from './lib/06.registra-formulario/controller.js';

export default {
  /**
   * @swagger
   * /api/www/form-register:
   *   post:
   *     tags:
   *       - Form Contact
   *     summary: Recibe y registra formulario
   *     description: Recibe y registra formulario
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - filecode
   *             additionalProperties: true
   *             properties:
   *               filecode:
   *                 type: string
   *                 description: Código alfanumérico identificador del archivo (máximo 50 caracteres)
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
  //@route('/api/www/form-register')
  //@method(['post'])
  form_register: controlador.form_register,
};
