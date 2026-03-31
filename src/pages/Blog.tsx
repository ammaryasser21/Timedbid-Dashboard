import React, { useState } from 'react';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import CustomSelect from '../components/ui/CustomSelect';
import { BookOpen, CheckCircle, Clock } from 'lucide-react';
import { TableCard, TableContainer, Table, THead, TBody, TR, TH, TD, EmptyState } from '../components/ui/Table';
import DensityToggle from '../components/ui/DensityToggle';
import ConfirmModal from '../components/ui/ConfirmModal';
import FieldError from '../components/ui/FieldError';
import { inputErrorClass } from '../lib/validation';

interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  publishDate: string;
  status: 'published' | 'draft';
  views: number;
  category: string;
}

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([
    {
      id: 1,
      title: 'دليل المزادات للمبتدئين',
      content: 'في هذا المقال سنتعلم أساسيات المشاركة في المزادات...',
      author: 'أحمد محمد',
      publishDate: '2025-01-15',
      status: 'published',
      views: 1250,
      category: 'تعليمي'
    },
    {
      id: 2,
      title: 'نصائح للفوز في المزادات',
      content: 'هذه مجموعة من النصائح المهمة لزيادة فرصك في الفوز...',
      author: 'فاطمة علي',
      publishDate: '2025-01-10',
      status: 'draft',
      views: 0,
      category: 'نصائح'
    },
    {
      id: 3,
      title: 'تاريخ المزادات في المملكة',
      content: 'المزادات لها تاريخ طويل في المملكة العربية السعودية...',
      author: 'محمد السعد',
      publishDate: '2025-01-05',
      status: 'published',
      views: 890,
      category: 'تاريخ'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: '',
    status: 'draft' as 'published' | 'draft'
  });
  const [compact, setCompact] = useState(false);
  const [sort, setSort] = useState<{ key: 'title' | 'author' | 'category' | 'publishDate' | 'views' | 'status' | null; dir: 'asc' | 'desc' } | null>(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [pendingDeletePostId, setPendingDeletePostId] = useState<number | null>(null);
  const [postFieldErrors, setPostFieldErrors] = useState<{
    title?: string;
    author?: string;
    category?: string;
    content?: string;
  }>({});

  // Computed stats for header cards
  const totalPosts = posts.length;
  const publishedCount = posts.filter(p => p.status === 'published').length;
  const draftCount = posts.filter(p => p.status === 'draft').length;
  const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);

  const statCards = [
    { title: 'إجمالي المقالات', value: totalPosts, icon: BookOpen, color: 'text-primary' },
    { title: 'منشور', value: publishedCount, icon: CheckCircle, color: 'text-primary' },
    { title: 'مسودة', value: draftCount, icon: Clock, color: 'text-primary' },
    { title: 'إجمالي المشاهدات', value: totalViews, icon: Eye, color: 'text-primary' },
  ];

  const handleAddPost = () => {
    setEditingPost(null);
    setPostFieldErrors({});
    setFormData({
      title: '',
      content: '',
      author: '',
      category: '',
      status: 'draft'
    });
    setShowModal(true);
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post);
    setPostFieldErrors({});
    setFormData({
      title: post.title,
      content: post.content,
      author: post.author,
      category: post.category,
      status: post.status
    });
    setShowModal(true);
  };

  const handleSavePost = () => {
    const next: typeof postFieldErrors = {};
    if (!formData.title.trim()) next.title = 'يرجى إدخال عنوان المقال';
    if (!formData.author.trim()) next.author = 'يرجى إدخال اسم المؤلف';
    if (!formData.category.trim()) next.category = 'يرجى إدخال التصنيف';
    if (!formData.content.trim()) next.content = 'يرجى إدخال محتوى المقال';
    setPostFieldErrors(next);
    if (Object.keys(next).length) return;

    if (editingPost) {
      setPosts(prev => prev.map(post => 
        post.id === editingPost.id 
          ? { 
              ...post, 
              ...formData,
              publishDate: formData.status === 'published' && post.status === 'draft' 
                ? new Date().toISOString().split('T')[0] 
                : post.publishDate
            }
          : post
      ));
      toast.success('تم تحديث المقال بنجاح');
    } else {
      const newPost: BlogPost = {
        id: Date.now(),
        ...formData,
        publishDate: formData.status === 'published' ? new Date().toISOString().split('T')[0] : '',
        views: 0
      };
      setPosts(prev => [...prev, newPost]);
      toast.success('تم إضافة المقال بنجاح');
    }

    setShowModal(false);
    setPostFieldErrors({});
  };

  const askDeletePost = (id: number) => {
    setPendingDeletePostId(id);
    setConfirmDeleteOpen(true);
  };

  const confirmDeletePost = () => {
    if (pendingDeletePostId == null) return;
    setPosts(prev => prev.filter(post => post.id !== pendingDeletePostId));
    toast.success('تم حذف المقال بنجاح');
    setPendingDeletePostId(null);
    setConfirmDeleteOpen(false);
  };

  const handleToggleStatus = (id: number) => {
    setPosts(prev => prev.map(post => 
      post.id === id 
        ? { 
            ...post, 
            status: post.status === 'published' ? 'draft' : 'published',
            publishDate: post.status === 'draft' ? new Date().toISOString().split('T')[0] : post.publishDate
          }
        : post
    ));
  };

  const getStatusBadge = (status: string) => {
    return status === 'published' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
  };

  const sortedPosts = [...posts].sort((a, b) => {
    if (!sort || !sort.key) return 0;
    const mul = sort.dir === 'asc' ? 1 : -1;
    if (sort.key === 'views') return mul * (a.views - b.views);
    if (sort.key === 'publishDate') return mul * (new Date(a.publishDate || 0).getTime() - new Date(b.publishDate || 0).getTime());
    // @ts-ignore
    return mul * String(a[sort.key] ?? '').localeCompare(String(b[sort.key] ?? ''), 'ar');
  });

  const toggleSort = (key: NonNullable<typeof sort>['key']) => {
    setSort(prev => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' } as any;
      if (prev.dir === 'asc') return { key, dir: 'desc' } as any;
      return null;
    });
  };

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text dark:text-dark-text">المدونة</h1>
          <p className="mt-1 text-sm text-text-secondary dark:text-dark-text-secondary">إدارة مقالات المدونة والمحتوى المنشور.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center gap-3">
          <DensityToggle compact={compact} onChange={setCompact} />
          <button onClick={handleAddPost} className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
            <Plus className="w-4 h-4" />
            <span>إضافة مقال</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <div key={idx} className="bg-real-background dark:bg-dark-real-background p-6 shadow-sm rounded-lg border border-foreground dark:border-dark-foreground">
              <div className="flex items-center">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                  <IconComp className={`w-6 h-6 ${card.color}`} />
                </div>
                <div className="mr-4 flex-1">
                  <dt className="text-sm font-medium text-text-secondary dark:text-dark-text-secondary">{card.title}</dt>
                  <dd className="text-2xl font-bold text-text dark:text-dark-text mt-1">{card.value.toLocaleString('ar-SA')}</dd>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Posts Table */}
      <TableCard>
        <TableContainer>
          <Table compact={compact}>
            <THead>
              <TR>
                <TH sortable sortDirection={sort?.key === 'title' ? sort.dir : null} onSort={() => toggleSort('title')}>العنوان</TH>
                <TH sortable sortDirection={sort?.key === 'author' ? sort.dir : null} onSort={() => toggleSort('author')}>المؤلف</TH>
                <TH sortable sortDirection={sort?.key === 'category' ? sort.dir : null} onSort={() => toggleSort('category')}>التصنيف</TH>
                <TH sortable sortDirection={sort?.key === 'publishDate' ? sort.dir : null} onSort={() => toggleSort('publishDate')}>التاريخ</TH>
                <TH sortable sortDirection={sort?.key === 'views' ? sort.dir : null} onSort={() => toggleSort('views')}>المشاهدات</TH>
                <TH sortable sortDirection={sort?.key === 'status' ? sort.dir : null} onSort={() => toggleSort('status')}>الحالة</TH>
                <TH>الإجراءات</TH>
              </TR>
            </THead>
            <TBody>
              {sortedPosts.length === 0 ? (
                <TR>
                  <TD colSpan={7} className="!px-0"><EmptyState title="لا توجد مقالات" subtitle="ابدأ بإضافة أول مقال" actionLabel="إضافة مقال" onAction={handleAddPost} /></TD>
                </TR>
              ) : (
                sortedPosts.map((post) => (
                  <TR key={post.id}>
                    <TD>
                      <div className="max-w-xs">
                        <div className="text-sm font-medium text-text dark:text-dark-text truncate">{post.title}</div>
                        <div className="text-xs text-text-secondary dark:text-dark-text-secondary truncate">{post.content.substring(0, 50)}...</div>
                      </div>
                    </TD>
                    <TD>{post.author}</TD>
                    <TD>{post.category}</TD>
                    <TD>{post.publishDate}</TD>
                    <TD>{post.views}</TD>
                    <TD>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(post.status)}`}>{post.status === 'published' ? 'منشور' : 'مسودة'}</span>
                    </TD>
                    <TD>
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleToggleStatus(post.id)} className="p-1 text-primary hover:bg-primary/10 rounded" title={post.status === 'published' ? 'إخفاء' : 'نشر'}><Eye className="w-4 h-4" /></button>
                        <button onClick={() => handleEditPost(post)} className="p-1 text-primary hover:bg-primary/10 rounded"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => askDeletePost(post.id)} className="p-1 text-red-500 hover:bg-red-500/10 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </TD>
                  </TR>
                ))
              )}
            </TBody>
          </Table>
        </TableContainer>
      </TableCard>

      {/* Blog Post Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-real-background dark:bg-dark-real-background rounded-lg shadow-xl border border-foreground dark:border-dark-foreground p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">
              {editingPost ? 'تعديل المقال' : 'إضافة مقال جديد'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  عنوان المقال
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, title: e.target.value }));
                    setPostFieldErrors(prev => ({ ...prev, title: undefined }));
                  }}
                  className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!postFieldErrors.title)}`}
                  placeholder="أدخل عنوان المقال"
                  aria-invalid={!!postFieldErrors.title}
                  aria-describedby={postFieldErrors.title ? 'blog-title-error' : undefined}
                />
                <FieldError id="blog-title-error" message={postFieldErrors.title} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  المؤلف
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, author: e.target.value }));
                    setPostFieldErrors(prev => ({ ...prev, author: undefined }));
                  }}
                  className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!postFieldErrors.author)}`}
                  placeholder="اسم المؤلف"
                  aria-invalid={!!postFieldErrors.author}
                  aria-describedby={postFieldErrors.author ? 'blog-author-error' : undefined}
                />
                <FieldError id="blog-author-error" message={postFieldErrors.author} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  التصنيف
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, category: e.target.value }));
                    setPostFieldErrors(prev => ({ ...prev, category: undefined }));
                  }}
                  className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!postFieldErrors.category)}`}
                  placeholder="تصنيف المقال"
                  aria-invalid={!!postFieldErrors.category}
                  aria-describedby={postFieldErrors.category ? 'blog-category-error' : undefined}
                />
                <FieldError id="blog-category-error" message={postFieldErrors.category} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  محتوى المقال
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, content: e.target.value }));
                    setPostFieldErrors(prev => ({ ...prev, content: undefined }));
                  }}
                  rows={6}
                  className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!postFieldErrors.content)}`}
                  placeholder="اكتب محتوى المقال هنا..."
                  aria-invalid={!!postFieldErrors.content}
                  aria-describedby={postFieldErrors.content ? 'blog-content-error' : undefined}
                />
                <FieldError id="blog-content-error" message={postFieldErrors.content} />
              </div>
              
                             <div>
                 <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                   الحالة
                 </label>
                 <CustomSelect
                   value={formData.status}
                   onChange={(val) => setFormData(prev => ({ ...prev, status: val as 'published' | 'draft' }))}
                   options={[
                     { value: 'draft', label: 'مسودة' },
                     { value: 'published', label: 'منشور' }
                   ]}
                   className="input-field"
                 />
               </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => { setShowModal(false); setPostFieldErrors({}); }}
                className="px-4 py-2 text-sm font-medium text-text-secondary dark:text-dark-text-secondary hover:text-text dark:hover:text-dark-text"
              >
                إلغاء
              </button>
              <button
                onClick={handleSavePost}
                className="px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                {editingPost ? 'تحديث' : 'إضافة'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={confirmDeleteOpen}
        title="تأكيد الحذف"
        message={<span>هل أنت متأكد من حذف هذا المقال؟ لا يمكن التراجع عن هذه العملية.</span>}
        confirmText="حذف"
        cancelText="إلغاء"
        onConfirm={confirmDeletePost}
        onCancel={() => { setConfirmDeleteOpen(false); setPendingDeletePostId(null); }}
      />
    </div>
  );
};

export default Blog;
