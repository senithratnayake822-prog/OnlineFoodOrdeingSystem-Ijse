import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Layers } from 'lucide-react';
import { getCategories, addCategory, updateCategory, deleteCategory } from '../services/api';
import type { Category } from '../types';
import { useToast } from '../components/ui/Toast';

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [formName, setFormName] = useState('');
  const [formEmoji, setFormEmoji] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  const openAdd = () => {
    setEditingCat(null);
    setFormName('');
    setFormEmoji('🍽️');
    setDialogOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditingCat(cat);
    setFormName(cat.name);
    setFormEmoji(cat.emoji);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formName.trim()) return;

    try {
        if (editingCat) {
            await updateCategory(Number(editingCat.id), { name: formName });
            showToast(`Category "${formName}" updated`, 'success');
        } else {
            await addCategory({ name: formName });
            showToast(`Category "${formName}" added`, 'success');
        }
        const updated = await getCategories();
        setCategories(updated);
        setDialogOpen(false);
    } catch(err) {
        showToast('Failed to save category', 'error');
    }
  };

  const handleDelete = async (cat: Category) => {
    try {
        await deleteCategory(Number(cat.id));
        setCategories(prev => prev.filter(c => c.id !== cat.id));
        showToast(`Category "${cat.name}" deleted`, 'info');
    } catch(err) {
        showToast('Failed to delete category', 'error');
    }
  };

  return (
    <div className="fade-in">
      <div className="page-toolbar">
        <div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {categories.length} categories
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd} id="add-category-btn">
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="category-grid stagger">
        {categories.map(cat => (
          <div key={cat.id} className="category-card" id={`cat-card-${cat.id}`}>
            <div className="cat-actions">
              <button
                className="btn btn-ghost btn-icon"
                onClick={() => openEdit(cat)}
                title="Edit"
              >
                <Edit2 size={14} />
              </button>
              <button
                className="btn btn-ghost btn-icon"
                onClick={() => handleDelete(cat)}
                title="Delete"
                style={{ color: 'var(--danger)' }}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <span className="emoji">{cat.emoji}</span>
            <span className="cat-name">{cat.name}</span>
          </div>
        ))}
        {categories.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <Layers />
            <p>No categories yet</p>
          </div>
        )}
      </div>

      {dialogOpen && (
        <>
          <div className="dialog-overlay" onClick={() => setDialogOpen(false)} />
          <div className="dialog" id="category-dialog" style={{ maxWidth: 420 }}>
            <div className="dialog-header">
              <h2>{editingCat ? 'Edit Category' : 'Add New Category'}</h2>
              <button
                className="dialog-close"
                onClick={() => setDialogOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="dialog-body">
              <div className="form-group">
                <label htmlFor="cat-emoji">Emoji Icon</label>
                <input
                  id="cat-emoji"
                  className="form-input"
                  value={formEmoji}
                  onChange={e => setFormEmoji(e.target.value)}
                  placeholder="🍕"
                  style={{ fontSize: '1.5rem', textAlign: 'center', maxWidth: 80 }}
                />
              </div>
              <div className="form-group">
                <label htmlFor="cat-name">Category Name</label>
                <input
                  id="cat-name"
                  className="form-input"
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  placeholder="e.g. Pasta"
                />
              </div>
            </div>
            <div className="dialog-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleSave} id="cat-save-btn">
                {editingCat ? 'Update' : 'Add Category'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
