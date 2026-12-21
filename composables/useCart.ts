export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  return {
    items: computed(() => cart.items),
    itemCount: computed(() => cart.itemCount),
    subtotalKurus: computed(() => cart.subtotalKurus),
    add: cart.add,
    updateQty: cart.updateQty,
    remove: cart.remove,
    openMiniCart: () => {
      ui.miniCartOpen = true
    },
  }
}
