import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`El servidor esta ejecutandose en el puerto ${PORT}`);
}); 