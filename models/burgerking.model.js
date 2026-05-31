import mongoose from 'mongoose';

const burgerkingSchema = new mongoose.Schema(
  {
    nombreProducto: {
      type: String,
      required: [true, 'El nombre del producto es obligatorio'],
      trim: true
    },
    categoria: {
      type: String,
      required: [true, 'La categoria es obligatoria'],
      trim: true,
      enum: [
        'Hamburguesa',
        'Combo',
        'Papas',
        'Bebida',
        'Postre',
        'King Jr',
        'Promocion'
      ]
    },
    descripcion: {
      type: String,
      required: [true, 'La descripcion es obligatoria'],
      trim: true
    },
    ingredientes: {
      type: [String],
      required: [true, 'Debe incluir al menos un ingrediente'],
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length > 0;
        },
        message: 'Debe incluir al menos un ingrediente'
      }
    },
    precio: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo']
    },
    calorias: {
      type: Number,
      required: [true, 'Las calorias son obligatorias'],
      min: [0, 'Las calorias no pueden ser negativas']
    },
    tamanio: {
      type: String,
      required: [true, 'El tamanio es obligatorio'],
      trim: true,
      enum: ['Pequeno', 'Mediano', 'Grande', 'Familiar']
    },
    disponible: {
      type: Boolean,
      default: true
    },
    sucursal: {
      type: String,
      required: [true, 'La sucursal es obligatoria'],
      trim: true
    },
    pais: {
      type: String,
      required: [true, 'El pais es obligatorio'],
      trim: true,
      default: 'Ecuador'
    },
    imagenUrl: {
      type: String,
      trim: true,
      default: ''
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const BurgerKingMenu = mongoose.model('BurgerKingMenu', burgerkingSchema);

export default BurgerKingMenu;
