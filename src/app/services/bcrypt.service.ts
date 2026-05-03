import { Injectable } from "@angular/core";
import bcrypt from "bcryptjs";

@Injectable({ providedIn: 'root' })
export class BcryptService {
  private readonly WORK_FACTOR = 10;
  private readonly MAX_BYTES = 72;

  // Trunca el texto a 72 bytes (límite de bcrypt)
  private truncateTo72Bytes(text: string): string {
    const encoded = new TextEncoder().encode(text);

    if (encoded.length <= this.MAX_BYTES) {
      return text;
    }

    // Corta a 72 bytes y decodifica sin romper caracteres multibyte
    const truncated = encoded.slice(0, this.MAX_BYTES);
    return new TextDecoder().decode(truncated);
  }

  async hash(text: string): Promise<string> {
    const safeText = this.truncateTo72Bytes(text);
    const salt = await bcrypt.genSalt(this.WORK_FACTOR);
    return bcrypt.hash(safeText, salt);
  }

  async verify(text: string, hashedText: string): Promise<boolean> {
    const safeText = this.truncateTo72Bytes(text);
    return bcrypt.compare(safeText, hashedText);
  }

  // Informa si el texto fue truncado
  exceedsLimit(text: string): boolean {
    return new TextEncoder().encode(text).length > this.MAX_BYTES;
  }
}
