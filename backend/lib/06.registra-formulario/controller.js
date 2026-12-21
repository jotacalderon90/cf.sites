import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';
import recaptcha from 'cl.jotacalderon.cf.framework/lib/recaptcha.js';

import domain from '../domain.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

const logger = log(import.meta.filename);

export default {
  form_register: async function (req, res) {
    try {
      const parseResult = validator.form_register.safeParse(req.body);

      if (!parseResult.success) {
        logger.error(parseResult);
        response.APIError(req, res, constants.error.validacion);
        return;
      }

      if (process.env.RECAPTCHA_PRIVATE) {
        await recaptcha.validate(req);
      }

      const origin = process.env.NODE_ENV === 'development' ? req.headers.host : req.headers.origin;

      await service.form_register({
        ...parseResult.data,
        origin: origin,
        host: domain.getParentDomain(req.headers.host),
      });

      response.APISuccess(res);
    } catch (error) {
      logger.error(error);
      response.APIError(
        req,
        res,
        constants.error.rest.form_register + ' ' + constants.error.controlador
      );
    }
  },
};
