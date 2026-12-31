import controlador from './lib/05.registro-click/controller.js';

export default {
  /**
   * @swagger
   * /api/www/registro-click:
   *   post:
   *     tags:
   *       - Registro de Click
   *     summary: Ejecutado en clicks como wa.me para registro
   *     description: Ejecutado en clicks como wa.me para registro (el controlador responde éxito directamente para dejar traza)
   *     requestBody:
   *       required: false
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             additionalProperties: true
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/www/registro-click')
  //@method(['post'])
  registro_click: controlador.registro_click,
};
