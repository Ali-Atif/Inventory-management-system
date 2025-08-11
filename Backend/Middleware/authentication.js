import jwt from 'jsonwebtoken';
export  const verifyToken =(req,res,next)=>{
    const authHeader = req.headers.authorization;
     if (!authHeader)
    return res.status(401).json({ message: 'Access denied. No token provided.' });
    const token= authHeader?.split(' ')[1];
    if(!token)return res.status(403).json({message:'token invalid'});
    try{
    const decoded= jwt.verify(token, process.env.JWT_SECRET|| 'yourSecretKey',);
    console.log("Decoded token:", decoded);
    req.user = decoded;
    next();
    }catch(err){
        console.error("Token verification error:", err);
        return res.status(403).json({ message: 'Invalid or expired token.' });
    }
  }