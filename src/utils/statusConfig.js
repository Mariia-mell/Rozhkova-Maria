export const getStatusConfig = (status) => {
  switch (status) {
    case 'pending':
      return {
        label: 'Ожидает',
        backgroundColor: '#FFF4E5',
        textColor: '#D97706',
      };
    case 'in_progress':
      return {
        label: 'В процессе',
        backgroundColor: '#E0F2FE',
        textColor: '#0284C7',
      };
    case 'completed':
      return {
        label: 'Выполнено',
        backgroundColor: '#DCFCE7',
        textColor: '#16A34A',
      };
    case 'cancelled':
      return {
        label: 'Отменено',
        backgroundColor: '#FEE2E2',
        textColor: '#DC2626',
      };
    default:
      return {
        label: status || 'Неизвестно',
        backgroundColor: '#F3F4F6',
        textColor: '#4B5563',
      };
  }
};
