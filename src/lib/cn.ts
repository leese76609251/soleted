/** 조건부 className 결합 (외부 라이브러리 없이 사용) */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
