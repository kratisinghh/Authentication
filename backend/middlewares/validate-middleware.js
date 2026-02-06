const validate = (Schema) => async (req, res, next) => {
    try {
      const parsedBody = Schema.parse(req.body); 
      req.body = parsedBody; 
      next(); 
    } catch (error) {
      res.status(400).json({
        message: "Validation Failed",
        errors: error.issues,
      });
    }
  };
  
  module.exports = validate;