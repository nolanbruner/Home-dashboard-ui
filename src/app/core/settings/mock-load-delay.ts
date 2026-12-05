export async function waitMockLoadDelay(loadDelayMs: number): Promise<void> {
  if (loadDelayMs <= 0) {
    return;
  }
  await new Promise((resolve) => setTimeout(resolve, loadDelayMs));
}
