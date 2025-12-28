import { Request, Response } from "express";
import Product from "../models/Product.model";


export const getProducts = async (req, res) => {
  try {
    //obtener todos los productos
    const products = await Product.findAll({
      //ordenar por precio, descendentemente
      order: [
        ['id', 'DESC']
      ]
    })
    res.json({ data: products })

  } catch (error) {
    console.log(error)
  }

}
export const getProductsById = async (req, res) => {
  try {
    //desestruccturamos id
    const { id } = req.params
    //buscamos el Product por su id
    const product = await Product.findByPk(id)
    if (!product) {
      return res.status(404).json({
        error: 'Producto no encontrado'
      })
    }
    res.json({ data: product })

  } catch (error) {
    console.log(error)
  }
}

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    //creas un nuevo producto y lo guardas en la base de datos
    const product = await Product.create(req.body)
    res.status(201).json({ data: product })
  } catch (error) {
    console.log(error)
  }
}

export const updateProduct = async (req, res) => {
  const { id } = req.params
  const product = await Product.findByPk(id)

  if (!product) {
    return res.status(404).json({
      error: 'Producto no encontrado'
    })
  }
  //Actualizar
  await product.update(req.body)
  await product.save()
  res.json({ data: product })
}

export const updateAvailability = async (req, res) => {
  const { id } = req.params
  const product = await Product.findByPk(id)

  if (!product) {
    return res.status(404).json({
      error: 'Producto no encontrado'
    })
  }
  //Actualizar availability a su contrario con patch
 product.availability = !product.dataValues.availability
  await product.save()
  res.json({ data: product })
}

export const deleteProduct = async (req, res) => {
  const { id } = req.params
  const product = await Product.findByPk(id)

  if (!product) {
    return res.status(404).json({
      error: 'Producto no encontrado'
    })
  }
 
  await product.destroy()
  res.json({data: 'Producto Eliminado' })
}



