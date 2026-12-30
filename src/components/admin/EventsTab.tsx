import React from 'react';
import { Calendar, Edit2, Trash2, RefreshCw, X, Upload, Save } from 'lucide-react';
import { ChurchEvent } from '../../types';

interface EventsTabProps {
  events: ChurchEvent[];
  actionLoading: string | null;
  isModalOpen: boolean;
  editEvent: Partial<ChurchEvent> | null;
  uploadingImage: boolean;
  onOpenModal: (event?: ChurchEvent | null) => void;
  onCloseModal: () => void;
  onChangeEvent: (event: Partial<ChurchEvent>) => void;
  onSave: (e: React.FormEvent) => void;
  onDelete: (id: string) => void;
  onUploadImage: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function EventsTab({
  events,
  actionLoading,
  isModalOpen,
  editEvent,
  uploadingImage,
  onOpenModal,
  onCloseModal,
  onChangeEvent,
  onSave,
  onDelete,
  onUploadImage,
}: EventsTabProps) {
  return (
    <>
      {events.length === 0 ? (
        <div className="text-center py-16">
          <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-bold text-gray-700">Nenhum evento cadastrado</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1">Insira congressos, palestras e cultos especiais clicando no botão Adicionar.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-gray-500 text-[10px] font-mono font-bold uppercase tracking-wider border-b border-gray-100">
                <th className="p-4">Data</th>
                <th className="p-4">Título</th>
                <th className="p-4">Categoria</th>
                <th className="p-4">Local / Hora</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {events.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex flex-col items-center justify-center bg-[#0c3945]/5 text-[#0c3945] rounded-lg h-11 w-11 shrink-0">
                      <span className="text-base font-black leading-none">{e.day}</span>
                      <span className="text-[8px] font-bold font-mono tracking-wider mt-0.5">{e.month.pt}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-900 leading-tight">{e.title.pt}</div>
                    <div className="text-xs text-gray-500 line-clamp-1 max-w-xs mt-0.5">{e.description?.pt}</div>
                  </td>
                  <td className="p-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wide bg-amber-50 text-amber-800 border border-amber-100">
                      {e.category}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-gray-600">
                    <div>{e.location.pt}</div>
                    <div className="font-mono mt-0.5 text-gray-400">{e.time}</div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => onOpenModal(e)}
                        className="p-2 hover:bg-blue-50 text-blue-600 hover:text-blue-700 rounded-lg transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(e.id)}
                        disabled={actionLoading === `delete_${e.id}`}
                        className="p-2 hover:bg-red-50 text-red-600 hover:text-red-700 rounded-lg transition-colors cursor-pointer"
                        title="Excluir"
                      >
                        {actionLoading === `delete_${e.id}` ? (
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

      {isModalOpen && editEvent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0c3945] p-5 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-amber-400" />
                <h3 className="font-bold text-lg font-sans">
                  {editEvent.id ? 'Editar Evento' : 'Cadastrar Novo Evento'}
                </h3>
              </div>
              <button onClick={onCloseModal} className="text-white/80 hover:text-white cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={onSave} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Dia (Número) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 18"
                    value={editEvent.day || ''}
                    onChange={(e) => onChangeEvent({ ...editEvent, day: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mês (Português, 3 letras) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: AGO"
                    value={editEvent.month?.pt || ''}
                    onChange={(e) => onChangeEvent({
                      ...editEvent,
                      month: { pt: e.target.value.toUpperCase(), en: e.target.value.toUpperCase() }
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Ano *</label>
                  <input
                    type="text"
                    required
                    value={editEvent.year || ''}
                    onChange={(e) => onChangeEvent({ ...editEvent, year: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Título (Português) *</label>
                  <input
                    type="text"
                    required
                    value={editEvent.title?.pt || ''}
                    onChange={(e) => onChangeEvent({
                      ...editEvent,
                      title: { ...editEvent.title, pt: e.target.value } as any
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                    placeholder="Ex: Congresso de Famílias 2026"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Title (English)</label>
                  <input
                    type="text"
                    value={editEvent.title?.en || ''}
                    onChange={(e) => onChangeEvent({
                      ...editEvent,
                      title: { ...editEvent.title, en: e.target.value } as any
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
                    placeholder="Ex: Family Conference 2026"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Categoria *</label>
                  <select
                    required
                    value={editEvent.category || 'proximos'}
                    onChange={(e) => onChangeEvent({ ...editEvent, category: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none bg-white"
                  >
                    <option value="proximos">Próximos Eventos / Geral</option>
                    <option value="conferencias">Conferências / Congressos</option>
                    <option value="ministerios">Ministérios / Estudos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Horário (HH:MM) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 19:30"
                    value={editEvent.time || ''}
                    onChange={(e) => onChangeEvent({ ...editEvent, time: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Local (Português) *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Templo Principal"
                  value={editEvent.location?.pt || ''}
                  onChange={(e) => onChangeEvent({
                    ...editEvent,
                    location: { pt: e.target.value, en: e.target.value }
                  })}
                  className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Imagem de Divulgação</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Cole a URL ou faça upload ao lado..."
                    value={editEvent.image || ''}
                    onChange={(e) => onChangeEvent({ ...editEvent, image: e.target.value })}
                    className="flex-grow px-3 py-2 border border-gray-250 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2a8182]"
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

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Descrição em Português</label>
                <textarea
                  rows={3}
                  value={editEvent.description?.pt || ''}
                  onChange={(e) => onChangeEvent({
                    ...editEvent,
                    description: { ...editEvent.description, pt: e.target.value } as any
                  })}
                  className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  placeholder="Explique detalhadamente o evento, preletores, preços etc."
                />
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
                  disabled={actionLoading === 'save_event'}
                  className="px-5 py-2 bg-[#0c3945] hover:bg-[#0c3945]/90 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-md cursor-pointer"
                >
                  {actionLoading === 'save_event' ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      <span>Salvando...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      <span>Salvar Evento</span>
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
