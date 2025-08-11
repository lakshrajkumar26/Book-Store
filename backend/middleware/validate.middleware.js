

const validate = (schema) => (req, res, next) => {    //double => =>
  try { 
    req.body = schema.parse(req.body); // schema.prse(coming data)  => correct then set to req.body
    next();
  } catch (err) {
    return res.status(400).json({ success: false, errors: err.errors });
  }
};

module.exports = {validate};