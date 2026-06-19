export const WithFocusTrap = {
  render: () => (
    <div>
      <button onClick={() => setOpen(true)}>모달 열기</button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <h2>모달 제목</h2>
        <button onClick={() => setOpen(false)}>닫기</button>
      </Modal>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모달이 열릴 때 포커스가 모달 안으로 이동하고, Escape로 닫힐 때 열기 버튼으로 복귀합니다.',
      },
    },
  },
};
