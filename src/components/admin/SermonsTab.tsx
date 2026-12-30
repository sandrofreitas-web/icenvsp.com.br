import React from 'react';
import { Video, Edit2, Trash2, RefreshCw, X, Globe, Upload, Save } from 'lucide-react';
import { Sermon } from '../../types';

interface SermonsTabProps {
  sermons: Sermon[];
  actionLoading: string | null;
  isModalOpen: boolean;
  editSermon: Partial<Sermon> | null;
  uploadingImage: boolean;
  onOpenModal: (sermon?: Sermon | null) => void;
  onCloseModal: () => void;
  onChangeSermon: (sermon: Partial<Sermon>) => void;
  onSave: (e: React.FormEvent) => void;
  onDelete: (id: string) => void;
  onUploadImage: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SermonsTab({
  sermons,
  actionLoading,
  isModalOpen,
  editSermon,
  uploadingImage,
  onOpenModal,
  onCloseModal,
  onChangeSermon,
  onSave,
  onDelete,
  onUploadImage,
}: SermonsTabProps) {
  return (
    <>
      {sermons.length === 0 ? (
        <div className="text-center py-16">
          <Video className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-bold text-gray-700">Nenhum sermão cadastrado</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1">Crie seu primeiro sermão no banco do Supabase clicando em Adicionar.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-gray-500 text-[10px] font-mono font-bold uppercase tracking-wider border-b border-gray-100">
                <th className="p-4">Capa</th>
                <th className="p-4">Título / Série</th>
                <th className="p-4">Pregador</th>
                <th className="p-4">Data</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {sermons.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <img src={s.image} alt="" className="h-10 w-16 object-cover rounded-md border" />
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-900 leading-tight">{s.title.pt}</div>
                    <div className="text-xs text-[#2a8182] font-medium mt-0.5">{s.series.pt}</div>
                  </td>
                  <td className="p-4 text-gray-600 font-medium">{s.preacher.pt}</td>
                  <td className="p-4 text-xs font-mono text-gray-500">{s.date}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => onOpenModal(s)}
                        className="p-2 hover:bg-blue-50 text-blue-600 hover:text-blue-700 rounded-lg transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(s.id)}
                        disabled={actionLoading === `delete_${s.id}`}
                        className="p-2 hover:bg-red-50 text-red-600 hover:text-red-700 rounded-lg transition-colors cursor-pointer"
                        title="Deletar"
                      >
                        {actionLoading === `delete_${s.id}` ? (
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

      {isModalOpen && editSermon && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0c3945] p-5 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center space-x-2">
                <Video className="h-5 w-5 text-amber-400" />
                <h3 className="font-bold text-lg font-sans">
                  {editSermon.id ? 'Editar Sermão' : 'Cadastrar Novo Sermão'}
                </h3>
              </div>
              <button onClick={onCloseModal} className="text-white/80 hover:text-white cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={onSave} className="p-6 space-y-4 overflow-y-auto">
              <div className="flex items-center space-x-1.5 text-xs text-blue-600 font-semibold bg-blue-50 p-2.5 rounded-lg">
                <Globe className="h-4 w-4 shrink-0" />
                <span>Opcional: Preencha a versão em Inglês (English) para suporte bilingue completo.</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Título (Português) *</label>
                  <input
                    type="text"
                    required
                    value={editSermon.title?.pt || ''}
                    onChange={(e) => onChangeSermon({
                      ...editSermon,
                      title: { ...editSermon.title, pt: e.target.value } as any
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Ex: A Suficiência das Escrituras"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Title (English)</label>
                  <input
                    type="text"
                    value={editSermon.title?.en || ''}
                    onChange={(e) => onChangeSermon({
                      ...editSermon,
                      title: { ...editSermon.title, en: e.target.value } as any
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Ex: The Sufficiency of Scripture"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Série (Português) *</label>
                  <input
                    type="text"
                    required
                    value={editSermon.series?.pt || ''}
                    onChange={(e) => onChangeSermon({
                      ...editSermon,
                      series: { ...editSermon.series, pt: e.target.value } as any
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Ex: Sola Scriptura"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Pregador *</label>
                  <input
                    type="text"
                    required
                    value={editSermon.preacher?.pt || ''}
                    onChange={(e) => onChangeSermon({
                      ...editSermon,
                      preacher: { pt: e.target.value, en: e.target.value }
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Ex: Rev. Marcos S. Oliveira"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Data *</label>
                  <input
                    type="date"
                    required
                    value={editSermon.date || ''}
                    onChange={(e) => onChangeSermon({ ...editSermon, date: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Duração</label>
                  <input
                    type="text"
                    value={editSermon.duration || ''}
                    onChange={(e) => onChangeSermon({ ...editSermon, duration: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Ex: 40 min"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tema Principal (Português)</label>
                  <input
                    type="text"
                    value={editSermon.theme?.pt || ''}
                    onChange={(e) => onChangeSermon({
                      ...editSermon,
                      theme: { ...editSermon.theme, pt: e.target.value } as any
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Ex: Fidelidade Bíblica"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Versículo Base</label>
                  <input
                    type="text"
                    value={editSermon.verse || ''}
                    onChange={(e) => onChangeSermon({ ...editSermon, verse: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Ex: 2 Timóteo 3:16-17"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Link do Vídeo (YouTube)</label>
                <input
                  type="url"
                  value={editSermon.videoUrl || ''}
                  onChange={(e) => onChangeSermon({ ...editSermon, videoUrl: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Imagem de Capa</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={editSermon.image || ''}
                    onChange={(e) => onChangeSermon({ ...editSermon, image: e.target.value })}
                    className="flex-grow px-3 py-2 border border-gray-250 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                    placeholder="Cole a URL ou faça upload ao lado..."
                  />
                  <label className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 cursor-pointer transition-colors shrink-0 select-none">
                    {uploadingImage ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin text-slate-500" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4 text-slate-500" />
                        <span>Fazer Upload</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={onUploadImage}
                      disabled={uploadingImage}
                      className="hidden"
                    />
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
                  disabled={actionLoading === 'save_sermon'}
                  className="px-5 py-2 bg-[#0c3945] hover:bg-[#0c3945]/90 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-md cursor-pointer"
                >
                  {actionLoading === 'save_sermon' ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      <span>Salvando...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      <span>Salvar Sermão</span>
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
