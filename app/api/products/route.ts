import { NextRequest, NextResponse } from 'next/server';
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/lib/db';
import { requireManager } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const filters = {
      category: searchParams.get('category') || undefined,
      search: searchParams.get('search') || undefined,
      minPrice: searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined,
      featured: searchParams.get('featured') === 'true' ? true : undefined,
      sale: searchParams.get('sale') === 'true' ? true : undefined,
    };

    const products = await getProducts(filters);

    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/products - Create product (Manager/Admin only)
export async function POST(request: NextRequest) {
  try {
    await requireManager(request);

    const data = await request.json();

    // Validation
    if (!data.name || !data.price || !data.category || !data.image) {
      return NextResponse.json(
        { error: 'Name, price, category, and image are required' },
        { status: 400 }
      );
    }

    const product = await createProduct({
      name: data.name,
      description: data.description,
      price: parseFloat(data.price),
      originalPrice: data.originalPrice ? parseFloat(data.originalPrice) : undefined,
      category: data.category,
      subcategory: data.subcategory,
      image: data.image,
      images: data.images || [],
      stockQuantity: data.stockQuantity ? parseInt(data.stockQuantity) : 0,
      sizes: data.sizes || [],
      colors: data.colors || [],
      material: data.material,
      tags: data.tags || [],
      featured: data.featured || false,
      sale: data.sale || false,
    });

    return NextResponse.json(
      {
        message: 'Product created successfully',
        product,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Create product error:', error);
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    if (error.message.includes('Forbidden')) {
      return NextResponse.json({ error: 'Forbidden: Manager or Admin access required' }, { status: 403 });
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/products - Update product (Manager/Admin only)
export async function PATCH(request: NextRequest) {
  try {
    await requireManager(request);

    const data = await request.json();

    if (!data.id) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.description) updateData.description = data.description;
    if (data.price) updateData.price = parseFloat(data.price);
    if (data.originalPrice) updateData.originalPrice = parseFloat(data.originalPrice);
    if (data.category) updateData.category = data.category;
    if (data.subcategory) updateData.subcategory = data.subcategory;
    if (data.image) updateData.image = data.image;
    if (data.images) updateData.images = data.images;
    if (data.stockQuantity !== undefined) updateData.stockQuantity = parseInt(data.stockQuantity);
    if (data.sizes) updateData.sizes = data.sizes;
    if (data.colors) updateData.colors = data.colors;
    if (data.material) updateData.material = data.material;
    if (data.tags) updateData.tags = data.tags;
    if (data.featured !== undefined) updateData.featured = data.featured;
    if (data.sale !== undefined) updateData.sale = data.sale;

    const product = await updateProduct(data.id, updateData);

    return NextResponse.json(
      {
        message: 'Product updated successfully',
        product,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Update product error:', error);
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    if (error.message.includes('Forbidden')) {
      return NextResponse.json({ error: 'Forbidden: Manager or Admin access required' }, { status: 403 });
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/products - Delete product (Manager/Admin only)
export async function DELETE(request: NextRequest) {
  try {
    await requireManager(request);

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('id');

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    await deleteProduct(productId);

    return NextResponse.json(
      { message: 'Product deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Delete product error:', error);
    
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    if (error.message.includes('Forbidden')) {
      return NextResponse.json({ error: 'Forbidden: Manager or Admin access required' }, { status: 403 });
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
