function maskirajOznake(tekst, nacin) {
    const regex = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

    return tekst.replace(regex, (oznaka, slova, prveDvije, zadnjeDvije) => {
        if (nacin === "sve") {
            return `[${slova}-****]`;
        }

        if (nacin === "prve") {
            return `[${slova}-**${zadnjeDvije}]`;
        }

        return oznaka;
    });
}

const biljeska = "Oznake [ABC-1234] i [XYZ-5678] su aktivne.";

console.log(maskirajOznake(biljeska, "sve"));
console.log(maskirajOznake(biljeska, "prve"));