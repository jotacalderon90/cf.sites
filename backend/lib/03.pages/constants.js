import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.index = 'Error al renderizar index';
_constants.error.rest.path = 'Error al renderizar página';

export default _constants;
