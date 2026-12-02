const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const rotor1 = "EKMFLGDQVZNTOWYHXUSPAIBRCJ";
const rotor2 = "AJDKSIRUXBLHWTMCQGZNPYFVOE";
const rotor3 = "BDFHJLCPRTXVZNYEIWGAKMUSQO";
const reflectorB = "YRUHQSLDPXNGOKMIEBFZCWVJAT";

// A becomes B (bc of offset +1)
// B becomes D (rotor3[1])
// D becomes C (bc of offset -1)
// C becomes rotor2[2] = D
// D becomes rotor1[3] = F
// F becomes reflectorB[5] = S
// S becomes 
// S becomes alpha[rotor2.indexOf(S) = 4] = E
// E becomes F (offset +1)
// F becomes alpha[rotor3.indexOf(F) = 2] = C
// C becomes B (offset -1)


/*** ref: https://www.101computing.net/enigma-machine-emulator/
Keyboard Input: A
Rotors Position: AAB
Plugboard Encryption: A
Wheel 3 Encryption: C
Wheel 2 Encryption: D
Wheel 1 Encryption: F
Reflector Encryption: S
Wheel 1 Encryption: S
Wheel 2 Encryption: E
Wheel 3 Encryption: B
Plugboard Encryption: B
Output (Lampboard): B

Keyboard Input: A
Rotors Position: AAC
Plugboard Encryption: A
Wheel 3 Encryption: D
Wheel 2 Encryption: K
Wheel 1 Encryption: N
Reflector Encryption: K
Wheel 1 Encryption: B
Wheel 2 Encryption: J
Wheel 3 Encryption: D
Plugboard Encryption: D
Output (Lampboard): D

Keyboard Input: A
Rotors Position: AAD
Plugboard Encryption: A
Wheel 3 Encryption: E
Wheel 2 Encryption: S
Wheel 1 Encryption: S
Reflector Encryption: F
Wheel 1 Encryption: D
Wheel 2 Encryption: C
Wheel 3 Encryption: Z
Plugboard Encryption: Z
Output (Lampboard): Z
 */

function encryptChar(char: string, rotor: string, offset: number, direction: 'forward' | 'back'): string {
  // incoming offset
  const incomingOffsetChar = alpha[(alpha.indexOf(char) + offset + 26) % 26];
  let encryptedChar;
  if (direction === 'forward') {
    encryptedChar = rotor[alpha.indexOf(incomingOffsetChar)]
  } else {
    encryptedChar = alpha[rotor.indexOf(incomingOffsetChar)]
  }
  // outgoing offset
  return alpha[(alpha.indexOf(encryptedChar) - offset + 26) % 26];
}

console.log(encryptChar('A', rotor3, 1, 'forward')); // should be C
console.log(encryptChar('E', rotor3, 1, 'back')); // should be B
console.log(encryptChar('A', rotor3, 2, 'forward')); // should be D
console.log(encryptChar('J', rotor3, 2, 'back')); // should be D

function encrypt(plaintext: string): string {
  let out = ""
  let rotor1pos = 0, rotor2pos = 0, rotor3pos = 0;
  for (const ch of plaintext) {
    rotor3pos += 1;
    let path = ''
    const rotor3Forward = encryptChar(ch, rotor3, rotor3pos, 'forward');
    path += rotor3Forward;
    const rotor2Forward = encryptChar(rotor3Forward, rotor2, rotor2pos, 'forward');
    path += rotor2Forward;
    const rotor1Forward = encryptChar(rotor2Forward, rotor1, rotor1pos, 'forward');
    path += rotor1Forward;
    const reflected = encryptChar(rotor1Forward, reflectorB, 0, 'forward');
    path += reflected;
    const rotor1Backward = encryptChar(reflected, rotor1, rotor1pos, 'back');
    path += rotor1Backward;
    const rotor2Backward = encryptChar(rotor1Backward, rotor2, rotor2pos, 'back');
    path += rotor2Backward;
    const rotor3Backward = encryptChar(rotor2Backward, rotor3, rotor3pos, 'back');
    path += rotor3Backward;

    console.log('path: ', path)

    out += rotor3Backward
  }
  console.log('out:', out)
  return out;
}

console.log(encrypt('AAAAA')); // should be BDZGO
