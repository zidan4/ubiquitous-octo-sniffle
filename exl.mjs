import express from 'express';

const app = express( );
app.use( express.json )

app.get( '/home', (req, res) => {
  return res.status(201).send({msg: "i has been a while"})
});

app.get( '/home/:id', (req, res) => {
  const { params: {id} } = req;
  const parsedId = parseInt( id );
  if ( isNaN(id) ) {
    return res.status(400).send("Not Found")
  }
});

const port = process.env.PORT || 3000;

app.listen( port => {
  console.log( `Running on ${port}` )
})