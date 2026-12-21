import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.form_contact = 'Error al enviar formulario de contacto';
_constants.error.rest.servicio_correo = 'Error al consumir servicio de correo';

export default _constants;
