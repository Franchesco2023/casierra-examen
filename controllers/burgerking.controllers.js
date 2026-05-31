import mongoose from 'mongoose';
import BurgerKingMenu from '../models/burgerking.model.js';

const crearProducto = async (req, res) => {
  try {
    const nuevoProducto = await BurgerKingMenu.create(req.body);

    return res.status(201).json({
      ok: true,
      mensaje: 'Producto de Burger King creado correctamente',
      data: nuevoProducto
    });
  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Error al crear el producto',
      error: error.message
    });
  }
};

const obtenerProductos = async (req, res) => {
  try {
    const productos = await BurgerKingMenu.find().sort({ createdAt: -1 });

    return res.status(200).json({
      ok: true,
      total: productos.length,
      data: productos
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al obtener los productos',
      error: error.message
    });
  }
};

const obtenerProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'ID invalido'
      });
    }

    const producto = await BurgerKingMenu.findById(id);

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Producto no encontrado'
      });
    }

    return res.status(200).json({
      ok: true,
      data: producto
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al obtener el producto',
      error: error.message
    });
  }
};

const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'ID invalido'
      });
    }

    const productoActualizado = await BurgerKingMenu.findByIdAndUpdate(
      id,
      req.body,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!productoActualizado) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Producto no encontrado'
      });
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Producto actualizado correctamente',
      data: productoActualizado
    });
  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Error al actualizar el producto',
      error: error.message
    });
  }
};

const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'ID invalido'
      });
    }

    const productoEliminado = await BurgerKingMenu.findByIdAndDelete(id);

    if (!productoEliminado) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Producto no encontrado'
      });
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Producto eliminado correctamente',
      data: productoEliminado
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al eliminar el producto',
      error: error.message
    });
  }
};

export {
  crearProducto,
  obtenerProductos,
  obtenerProductoPorId,
  actualizarProducto,
  eliminarProducto
};
