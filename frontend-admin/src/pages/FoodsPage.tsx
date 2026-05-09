import React, { useState, useMemo, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, Star, X } from 'lucide-react';
import { useToast } from '../components/ui/Toast';
import { getFoods, addFood, updateFood, deleteFood, getCategories } from '../services/api';
import type { FoodItem } from '../types';

export function FoodsPage() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [categories, setCategories] = useState<{id: number, name: string}[]>([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingFood, setEditingFood] = useState<FoodItem | null>(null);
  const { showToast } = useToast();

  const emptyForm: FoodItem = {
    id: '',
    name: '',
    description: '',
    price: 0,
    image: '',
    rating: 0,
    categoryName: '',
    available: true,
  };
  const [form, setForm] = useState<FoodItem>(emptyForm);

  useEffect(() => {
    getFoods().then(f => setFoods(f)).catch(console.error);
    getCategories().then(c => setCategories(c)).catch(console.error);
  }, []);

  const CATEGORY_FILTERS = ['All', ...categories.map(c => c.name)];

  const filtered = useMemo(() => {
    return foods.filter(f => {
      const matchesCat = categoryFilter === 'All' || f.categoryName === categoryFilter;
      const matchesSearch =
        searchQuery === '' ||
        f.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [foods, categoryFilter, searchQuery]);

  const openAdd = () => {
    setEditingFood(null);
    setForm({ ...emptyForm, id: `food-${Date.now()}` });
    setDialogOpen(true);
  };

  const openEdit = (food: FoodItem) => {
    setEditingFood(food);
    setForm({ ...food });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) return;
    
    const cat = categories.find(c => c.name === form.categoryName);
    const categoryId = cat ? cat.id : 1;
    
    const payload = {
        name: form.name,
        description: form.description,
        price: form.price,
        status: form.available ? 'AVAILABLE' : 'UNAVAILABLE',
        categoryId: categoryId,
        image: form.image
    };

    try {
        if (editingFood) {
          await updateFood(Number(form.id), payload);
          showToast(`"${form.name}" updated successfully`, 'success');
        } else {
          await addFood(payload);
          showToast(`"${form.name}" added successfully`, 'success');
        }
        const updatedFoods = await getFoods();
        setFoods(updatedFoods);
        setDialogOpen(false);
    } catch (error) {
        showToast(`Failed to save food item`, 'error');
    }
  };

  const handleDelete = async (food: FoodItem) => {
    try {
        await deleteFood(Number(food.id));
        setFoods(prev => prev.filter(f => f.id !== food.id));
        showToast(`"${food.name}" removed`, 'info');
    } catch (error) {
        showToast(`Failed to remove food item`, 'error');
    }
  };

  return (
    <div className="fade-in">
      <div className="page-toolbar">
        <div className="filter-bar">
          {CATEGORY_FILTERS.map(cat => (
            <button
              key={cat}
              className={`filter-chip ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div className="search-input-wrapper">
            <Search />
            <input
              className="form-input"
              placeholder="Search foods..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              id="foods-search"
            />
          </div>
          <button className="btn btn-primary" onClick={openAdd} id="add-food-btn">
            <Plus size={18} />
            Add Food
          </button>
        </div>
      </div>

      <div className="food-grid stagger">
        {filtered.map(food => (
          <div key={food.id} className="food-card" id={`food-card-${food.id}`}>
            <div className="food-card-image">
              <img src={food.image} alt={food.name} />
              {!food.available && (
                <div className="unavailable-overlay">UNAVAILABLE</div>
              )}
            </div>
            <div className="food-card-body">
              <div className="food-name">{food.name}</div>
              <div className="food-desc">{food.description}</div>
              <div className="food-card-meta">
                <span className="food-price">${food.price.toFixed(2)}</span>
                <span className="food-rating">
                  <Star />
                  {food.rating}
                </span>
              </div>
            </div>
            <div className="food-card-actions">
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => openEdit(food)}
                title="Edit"
              >
                <Edit2 size={15} />
                Edit
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => handleDelete(food)}
                title="Delete"
                style={{ color: 'var(--danger)' }}
              >
                <Trash2 size={15} />
                Remove
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <Search />
            <p>No food items found</p>
          </div>
        )}
      </div>

      {dialogOpen && (
        <>
          <div className="dialog-overlay" onClick={() => setDialogOpen(false)} />
          <div className="dialog" id="food-dialog">
            <div className="dialog-header">
              <h2>{editingFood ? 'Edit Food Item' : 'Add New Food Item'}</h2>
              <button
                className="dialog-close"
                onClick={() => setDialogOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="dialog-body">
              <div className="form-group">
                <label htmlFor="food-name">Name</label>
                <input
                  id="food-name"
                  className="form-input"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Hawaiian Pizza"
                />
              </div>
              <div className="form-group">
                <label htmlFor="food-desc">Description</label>
                <textarea
                  id="food-desc"
                  className="form-input"
                  value={form.description}
                  onChange={e =>
                    setForm(f => ({ ...f, description: e.target.value }))
                  }
                  placeholder="Describe the dish..."
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="form-group">
                  <label htmlFor="food-price">Price ($)</label>
                  <input
                    id="food-price"
                    className="form-input"
                    type="number"
                    step="0.01"
                    min="0"
                    value={form.price || ''}
                    onChange={e =>
                      setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="food-rating">Rating</label>
                  <input
                    id="food-rating"
                    className="form-input"
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={form.rating || ''}
                    onChange={e =>
                      setForm(f => ({
                        ...f,
                        rating: parseFloat(e.target.value) || 0,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="food-category">Category</label>
                <select
                  id="food-category"
                  className="form-input"
                  value={form.categoryName}
                  onChange={e =>
                    setForm(f => ({ ...f, categoryName: e.target.value }))
                  }
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="food-image">Image URL</label>
                <input
                  id="food-image"
                  className="form-input"
                  value={form.image}
                  onChange={e =>
                    setForm(f => ({ ...f, image: e.target.value }))
                  }
                  placeholder="https://..."
                />
              </div>
              <div className="form-group">
                <label>Availability</label>
                <div className="toggle-wrapper">
                  <button
                    type="button"
                    className={`toggle ${form.available ? 'active' : ''}`}
                    onClick={() =>
                      setForm(f => ({ ...f, available: !f.available }))
                    }
                    id="food-availability-toggle"
                  >
                    <div className="toggle-thumb" />
                  </button>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {form.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>
              </div>
            </div>
            <div className="dialog-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleSave} id="food-save-btn">
                {editingFood ? 'Update' : 'Add Item'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
