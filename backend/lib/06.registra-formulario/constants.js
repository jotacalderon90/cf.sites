import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.form_register = 'Error al registrar formulario';
_constants.error.rest.servicio_archivosprivados = 'Error al consumir servicio de archivosprivados';

export default _constants;
