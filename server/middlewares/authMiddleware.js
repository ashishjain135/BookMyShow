/**
 * 1. We are extracting the token from the header
 * 2. Verifying the token is valid or not
 * 3. The token is verified using a secret key
(process.env.secret_key_jwt). If the token is valid, it returns the
decoded token
  * 4. Next a very important part is that we are pulling out the data (
user id ) from the token and making it available to the request
object
*5. Now the same request object is shared by any following
middleware or controller
*6. The userId from the verified token is attached to the req.body,
making it accessible in subsequent middleware or route
handlers.
 */

const jwt = require('jsonwebtoken');
const auth = (req, res, next) => {
    try {
        console.log("req.headers", req.headers.authorization);
        const token = req.headers.authorization.split(" ")[1];
        console.log("token", token);
        const verifiedtoken = jwt.verify(token, process.env.JWT_SECRET);
        console.log("verifiedtoken", verifiedtoken);
        req.body.userId = verifiedtoken.userId;
        next();
    } catch (error) {
        res.status(401).send({ success: false, message: "Token Invalid" });
    }
};

module.exports = auth;