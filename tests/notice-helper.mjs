// Accept only on entry. A second modal during a test must block the interaction.
export async function acceptNotice(scope) {
  const modal=scope.locator('.data-notice');
  await modal.locator('.notice-confirm').click({timeout:7000});
  await modal.waitFor({state:'hidden',timeout:3000});
}
