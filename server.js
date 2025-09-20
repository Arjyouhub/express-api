import express from 'express';
import userRouter from './routs/routes.js'

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/user', userRouter);
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.status(200).send('Home');

});

app.post('/', (req, res) => {
  res.status(201).json({message : 'user created',
    data:req.body
  
    
 }) 
})

app.get('/search', (req, res) => {
  res.json({
    message: 'Query params received',
    query: req.query
  });
});

app.put('/user/:id', (req, res) => {
  res.json({
    message: `User ${req.params.id} updated`,
    newData: req.body
  });
});

app.delete('/user/:id', (req, res) => {
  res.json({
    message: `User ${req.params.id} deleted`
  });
});

app.get('/error', (req, res, next) => {
  const err = new Error('Something went wrong!');
  next(err);
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
