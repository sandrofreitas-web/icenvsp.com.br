import React from 'react';
import { Layers, Edit2, Trash2, RefreshCw, X, Globe, Upload, Save } from 'lucide-react';
import { CarouselSlide } from '../../types';

interface CarouselTabProps {
  slides: CarouselSlide[];
  actionLoading: string | null;
  isModalOpen: boolean;
  editCarousel: Partial<CarouselSlide> | null;
  uploadingImage: boolean;
  isSupabaseConfigured: boolean;
  onOpenModal: (slide?: CarouselSlide | null) => void;
  onCloseModal: () => void;
  onChangeCarousel: (slide: Partial<CarouselSlide>) => void;
  onSave: (e: React.FormEvent) => void;
  onDelete: (id: string) => void;
  onUploadImage: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function CarouselTab({
  slides,
  actionLoading,
  isModalOpen,
  editCarousel,
  uploadingImage,
  isSupabaseConfigured,
  onOpenModal,
  onCloseModal,
  onChangeCarousel,
  onSave,
  onDelete,
  onUploadImage,
}: CarouselTabProps) {
  return (
    <>
      {slides.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Layers className="h-10 w-10 mx-auto mb-2 text-gray-300" />
          <p className="text-sm font-medium">Nenhum banner cadastrado no carrossel.</p>
          <p className="text-xs text-gray-400 mt-1">Clique em "+ Adicionar" para cadastrar o primeiro slide.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-[11px] font-mono font-bold text-gray-500 uppercase tracking-wider bg-slate-50">
                <th className="py-3 px-4">Ordem</th>
                <th className="py-3 px-4">Banner / Imagem</th>
                <th className="py-3 px-4">Etiqueta / Data</th>
                <th className="py-3 px-4">Título do Slide</th>
                <th className="py-3 px-4">Destino / Botão</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {slides.map((slide) => (
                <tr key={slide.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-gray-600">
                    #{slide.sort_order}
                  </td>
                  <td className="py-3 px-4">
                    <div className="w-20 h-11 rounded-lg overflow-hidden border border-gray-200 bg-neutral-900 shadow-sm relative">
                      <img
                        src={slide.image}
                        alt={slide.title?.pt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-amber-700 font-bold">
                    {slide.tag?.pt}
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-900 max-w-xs">
                    {slide.title?.pt}
                    <span className="block text-[11px] font-normal text-gray-500 truncate mt-0.5">
                      {slide.description?.pt}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200/60 px-2 py-0.5 rounded text-[11px] font-medium">
                      {slide.buttonText?.pt} → {slide.buttonLink}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      slide.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {slide.active ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => onOpenModal(slide)}
                        className="p-1.5 bg-gray-100 hover:bg-[#2a8182] text-gray-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(slide.id)}
                        disabled={actionLoading === `delete_${slide.id}`}
                        className="p-1.5 bg-gray-100 hover:bg-red-600 text-gray-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                        title="Excluir"
                      >
                        {actionLoading === `delete_${slide.id}` ? (
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && editCarousel && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0c3945] p-5 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center space-x-2">
                <Layers className="h-5 w-5 text-amber-400" />
                <h3 className="font-bold text-lg font-sans">
                  {editCarousel.id ? 'Editar Banner do Carrossel' : 'Novo Banner do Carrossel'}
                </h3>
              </div>
              <button onClick={onCloseModal} className="text-white/80 hover:text-white cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={onSave} className="p-6 space-y-4 overflow-y-auto">
              <div className="flex items-center space-x-1.5 text-xs text-blue-600 font-semibold bg-blue-50 p-2.5 rounded-lg">
                <Globe className="h-4 w-4 shrink-0" />
                <span>Banners do carrossel principal exibidos no topo da página Inicial.</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Etiqueta / Data (Português) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 25 DE MAIO"
                    value={editCarousel.tag?.pt || ''}
                    onChange={(e) => onChangeCarousel({
                      ...editCarousel,
                      tag: { pt: e.target.value, en: editCarousel.tag?.en || '' }
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tag / Date (English)</label>
                  <input
                    type="text"
                    placeholder="Ex: MAY 25"
                    value={editCarousel.tag?.en || ''}
                    onChange={(e) => onChangeCarousel({
                      ...editCarousel,
                      tag: { pt: editCarousel.tag?.pt || '', en: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Título do Slide (Português) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Retiro de Jovens 2026: Conectados na Videira"
                    value={editCarousel.title?.pt || ''}
                    onChange={(e) => onChangeCarousel({
                      ...editCarousel,
                      title: { pt: e.target.value, en: editCarousel.title?.en || '' }
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Slide Title (English)</label>
                  <input
                    type="text"
                    placeholder="Ex: Youth Retreat 2026"
                    value={editCarousel.title?.en || ''}
                    onChange={(e) => onChangeCarousel({
                      ...editCarousel,
                      title: { pt: editCarousel.title?.pt || '', en: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Descrição Breve (Português)</label>
                <textarea
                  rows={2}
                  placeholder="Ex: Três dias de comunhão, louvor e estudo bíblico."
                  value={editCarousel.description?.pt || ''}
                  onChange={(e) => onChangeCarousel({
                    ...editCarousel,
                    description: { pt: e.target.value, en: editCarousel.description?.en || '' }
                  })}
                  className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Brief Description (English)</label>
                <textarea
                  rows={2}
                  placeholder="Ex: Three days of fellowship and Bible study."
                  value={editCarousel.description?.en || ''}
                  onChange={(e) => onChangeCarousel({
                    ...editCarousel,
                    description: { pt: editCarousel.description?.pt || '', en: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Imagem de Fundo (Banner HD) *</label>
                <div className="space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="https://..."
                    value={editCarousel.image || ''}
                    onChange={(e) => onChangeCarousel({ ...editCarousel, image: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none font-mono text-xs"
                  />
                  <div className="flex items-center space-x-3">
                    <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors">
                      <Upload className="h-3.5 w-3.5 text-gray-500" />
                      <span>{uploadingImage ? 'Enviando...' : 'Fazer Upload de Imagem'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={onUploadImage}
                        disabled={uploadingImage || !isSupabaseConfigured}
                        className="hidden"
                      />
                    </label>
                    <span className="text-[11px] text-gray-400">Recomendado: 1200x600px ou superior</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Texto do Botão (Português)</label>
                  <input
                    type="text"
                    value={editCarousel.buttonText?.pt || 'Saiba Mais'}
                    onChange={(e) => onChangeCarousel({
                      ...editCarousel,
                      buttonText: { pt: e.target.value, en: editCarousel.buttonText?.en || 'Learn More' }
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Link do Botão (Aba Destino)</label>
                  <select
                    value={editCarousel.buttonLink || 'eventos'}
                    onChange={(e) => onChangeCarousel({ ...editCarousel, buttonLink: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none bg-white"
                  >
                    <option value="eventos">Aba Eventos</option>
                    <option value="cultos">Aba Cultos</option>
                    <option value="sermoes">Aba Sermões</option>
                    <option value="sobre">Aba Sobre</option>
                    <option value="contato">Aba Contato</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Ordem de Exibição (Sort Order) *</label>
                  <input
                    type="number"
                    required
                    value={editCarousel.sort_order || 1}
                    onChange={(e) => onChangeCarousel({ ...editCarousel, sort_order: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
                <div className="pt-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editCarousel.active !== false}
                      onChange={(e) => onChangeCarousel({ ...editCarousel, active: e.target.checked })}
                      className="h-4 w-4 text-[#2a8182] rounded border-gray-300 focus:ring-[#2a8182]"
                    />
                    <span className="text-xs font-bold text-gray-700 uppercase">Banner Ativo (Exibir no site)</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end space-x-2 shrink-0">
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="px-4 py-2 border border-gray-200 text-gray-500 rounded-lg text-xs font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={actionLoading === 'save_carousel'}
                  className="px-5 py-2 bg-[#0c3945] hover:bg-[#0c3945]/90 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-md cursor-pointer"
                >
                  {actionLoading === 'save_carousel' ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      <span>Salvando...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      <span>Salvar Banner</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
