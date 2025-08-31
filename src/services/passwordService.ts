export default function generatePassword() {
    let password: string = '';
    let passwordLength: number = 8;
    let characters: string = '8@#Qw1^z{0n$Kp]6g!k?b;[.o2vA3r|,d4}*5x%7y&u+_l<j>hC)f(Ps=mtiLqJcVZBWEYXGDSUOaNIRTMF';

    for (let index = 0; index < passwordLength; index++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    return password;
}