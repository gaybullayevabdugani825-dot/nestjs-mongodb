import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item, ItemDocument } from './item.schema';
import { CreateItemDto, UpdateItemDto, QueryItemDto } from './item.dto';

@Injectable()
export class ItemService {
  constructor(
    @InjectModel(Item.name) private itemModel: Model<ItemDocument>,
  ) {}

  async create(createItemDto: CreateItemDto): Promise<Item> {
    const newItem = new this.itemModel(createItemDto);
    return newItem.save();
  }

  async findAll(queryDto: QueryItemDto) {
    const {
      page = 1,
      limit = 10,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      onlyAvailable = false
    } = queryDto;

    const skip = (page - 1) * limit;
    
    // Filter yaratish
    const filter: any = {};
    
    // Faqat mavjud mahsulotlar
    if (onlyAvailable) {
      filter.quantity = { $gt: 0 };
    }
    
    // Qidiruv
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Tartiblash
    const sort: any = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const [items, total] = await Promise.all([
      this.itemModel
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .exec(),
      this.itemModel.countDocuments(filter),
    ]);

    return {
      items,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string): Promise<Item> {
    const item = await this.itemModel.findById(id).exec();
    if (!item) {
      throw new NotFoundException(`ID ${id} bilan mahsulot topilmadi`);
    }
    return item;
  }

  async update(id: string, updateItemDto: UpdateItemDto): Promise<Item> {
    const updatedItem = await this.itemModel
      .findByIdAndUpdate(id, updateItemDto, { new: true })
      .exec();
    
    if (!updatedItem) {
      throw new NotFoundException(`ID ${id} bilan mahsulot topilmadi`);
    }
    
    return updatedItem;
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.itemModel.findByIdAndDelete(id).exec();
    
    if (!result) {
      throw new NotFoundException(`ID ${id} bilan mahsulot topilmadi`);
    }
    
    return { message: 'Mahsulot muvaffaqiyatli ochirildi' };
  }
}