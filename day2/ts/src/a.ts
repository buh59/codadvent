export class Sign {
  public static is_positive(string_number: string | null | undefined): boolean {
    if (string_number === null || string_number === undefined || string_number.length === 0)
      return false;

    let plus_signs = 0;
    let minus_signs = 0;

    for (let i = 0; i < string_number.length; i++) {
      const c = string_number.charAt(i);
      if (c === "+") plus_signs++;
      else if (c === "-") minus_signs++;
      else return false;
    }

    return plus_signs > minus_signs;
  }
}
