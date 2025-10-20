interface DebouncedFunction<T extends (...args: unknown[]) => void> {
  (...args: Parameters<T>): void;
  cancel: () => void;
  flush: () => void;
  pending: () => boolean;
}

/**
 * 防抖函数封装
 * @param fn      需要防抖的原始函数（无返回值）
 * @param delay   防抖延迟（单位：ms）
 * @param leading 是否立即触发（默认 false）
 * @returns       包装后的防抖函数
 */
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number,
  leading: boolean = false
): DebouncedFunction<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: Parameters<T> | null = null;
  let invoked = false;

  const clearTimer = (): void => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  // 使用箭头函数自动捕获 this
  const invoke = (): void => {
    if (lastArgs) {
      fn(...lastArgs); // 直接调用，依赖外部的 this
      lastArgs = null;
      invoked = true;
    }
  };

  const debounced = function (this: unknown, ...args: Parameters<T>): void {
    lastArgs = args;

    if (leading && !timer && !invoked) {
      invoke();
    } else {
      clearTimer();
    }

    timer = setTimeout(() => {
      if (!leading || invoked) {
        invoke();
      }
      timer = null;
      invoked = false;
    }, delay);
  };

  debounced.cancel = (): void => {
    clearTimer();
    lastArgs = null;
    invoked = false;
  };

  debounced.flush = (): void => {
    clearTimer();
    invoke();
    invoked = false;
  };

  debounced.pending = (): boolean => timer !== null;

  return debounced as DebouncedFunction<T>;
}
