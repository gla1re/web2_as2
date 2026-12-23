const express = require('express');
const app = express();
const profileRoutes = require('./routes/profileRoutes')
const PORT = 3000;
app.use(express.json());

app.use((req,res,next)=>{
  console.log(req.method+' '+req.url);
  next();
});

app.use('/api/profiles',profileRoutes);

app.use((req,res)=>{
  res.status(404).json({error:'Route not found' });
});

app.use((err,req,res,next)=>{
  if (err.type==='entity.parse.failed') {
    return res.status(400).json({error:'Invalid JSON'});
  }
  console.log(err);
  res.status(500).json({error:'Internal server error'});
});

app.listen(PORT,()=>{
  console.log('Server is running on http://localhost:'+PORT);
});
