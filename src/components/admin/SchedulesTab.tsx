import React from 'react';
import { Clock, Edit2, Trash2, RefreshCw, X, Save } from 'lucide-react';
import { WeeklySchedule } from '../../lib/mealPublicApi';

interface SchedulesTabProps {
  schedules: WeeklySchedule[];
  actionLoading: string | null;
  isModalOpen: boolean;
  editSchedule: Partial<WeeklySchedule> | null;
  onOpenModal: (schedule?: WeeklySchedule | null) => void;
  onCloseModal: () => void;
  onChangeSchedule: (schedule: Partial<WeeklySchedule>) => void;
  onSave: (e: React.FormEvent) => void;
  onDelete: (id: string) => void;
}

export default function SchedulesTab({
  schedules,
  actionLoading,
  isModalOpen,
  editSchedule,
  onOpenModal,
  onCloseModal,
  onChangeSchedule,
  onSave,
  onDelete,
}: SchedulesTabProps) {
  return (
    <>
      {schedules.length === 0 ? (
        <div className="text-center py-16">
          <Clock className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-bold text-gray-700">Nenhum culto cadastrado</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1">Insira os horários da Escola Bíblica Dominical e cultos semanais.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-gray-500 text-[10px] font-mono font-bold uppercase tracking-wider border-b border-gray-100">
                <th className="p-4">Ordem</th>
                <th className="p-4">Dia & Horário</th>
                <th className="p-4">Título</th>
                <th className="p-4">Descrição</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {schedules.map((sch) => (
                <tr key={sch.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 font-mono font-bold text-gray-400">{sch.sort_order}</td>
                  <td className="p-4 font-bold text-amber-800">{sch.day_time.pt}</td>
                  <td className="p-4 font-semibold text-gray-800">{sch.title.pt}</td>
                  <td className="p-4 text-xs text-gray-500 max-w-xs">{sch.description.pt}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => onOpenModal(sch)}
                        className="p-2 hover:bg-blue-50 text-blue-600 hover:text-blue-700 rounded-lg transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(sch.id)}
                        disabled={actionLoading === `delete_${sch.id}`}
                        className="p-2 hover:bg-red-50 text-red-600 hover:text-red-700 rounded-lg transition-colors cursor-pointer"
                        title="Excluir"
                      >
                        {actionLoading === `delete_${sch.id}` ? (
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

      {isModalOpen && editSchedule && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0c3945] p-5 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-amber-400" />
                <h3 className="font-bold text-lg font-sans">
                  {editSchedule.id && !isNaN(Number(editSchedule.id)) ? 'Editar Culto/Programação' : 'Cadastrar Horário Semanal'}
                </h3>
              </div>
              <button onClick={onCloseModal} className="text-white/80 hover:text-white cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={onSave} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Dia & Horário (Português) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Domingo, 18h00"
                    value={editSchedule.day_time?.pt || ''}
                    onChange={(e) => onChangeSchedule({
                      ...editSchedule,
                      day_time: { pt: e.target.value, en: editSchedule.day_time?.en || '' }
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Day & Time (English)</label>
                  <input
                    type="text"
                    placeholder="Ex: Sunday, 6:00 PM"
                    value={editSchedule.day_time?.en || ''}
                    onChange={(e) => onChangeSchedule({
                      ...editSchedule,
                      day_time: { pt: editSchedule.day_time?.pt || '', en: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Título do Culto (Português) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Culto de Adoração Principal"
                    value={editSchedule.title?.pt || ''}
                    onChange={(e) => onChangeSchedule({
                      ...editSchedule,
                      title: { pt: e.target.value, en: editSchedule.title?.en || '' }
                    })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Title of Service (English)</label>
                  <input
                    type="text"
                    placeholder="Ex: Main Worship Service"
                    value={editSchedule.title?.en || ''}
                    onChange={(e) => onChangeSchedule({
                      ...editSchedule,
                      title: { pt: editSchedule.title?.pt || '', en: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Ordem de Exibição (Sort Order) *</label>
                  <input
                    type="number"
                    required
                    value={editSchedule.sort_order || 1}
                    onChange={(e) => onChangeSchedule({ ...editSchedule, sort_order: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Descrição Breve (Português)</label>
                <textarea
                  rows={2}
                  placeholder="Ex: Culto focado em liturgia bíblica, louvor e pregação."
                  value={editSchedule.description?.pt || ''}
                  onChange={(e) => onChangeSchedule({
                    ...editSchedule,
                    description: { pt: e.target.value, en: editSchedule.description?.en || '' }
                  })}
                  className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Brief Description (English)</label>
                <textarea
                  rows={2}
                  placeholder="Ex: Expository preaching and congregational worship."
                  value={editSchedule.description?.en || ''}
                  onChange={(e) => onChangeSchedule({
                    ...editSchedule,
                    description: { pt: editSchedule.description?.pt || '', en: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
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
                  disabled={actionLoading === 'save_schedule'}
                  className="px-5 py-2 bg-[#0c3945] hover:bg-[#0c3945]/90 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 shadow-md cursor-pointer"
                >
                  {actionLoading === 'save_schedule' ? (
                    <>
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      <span>Salvando...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      <span>Salvar Programação</span>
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
