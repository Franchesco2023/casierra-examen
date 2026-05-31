import { Router } from 'express';
import burgerkingRoutes from './burgerking.routes.js';

const indexRoutes = Router();

indexRoutes.get('/', (req, res) => {
  res.status(200).json({
    ok: true,
    mensaje: 'API Burger King funcionando correctamente',
    endpoints: {
      burgerking: '/api/burgerking'
    }
  });
});

indexRoutes.use('/burgerking', burgerkingRoutes);

export default indexRoutes;
