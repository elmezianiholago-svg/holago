
function startLesson(lesson) {

    const lessons = {

        "El alfabeto": "cours/alphabet.html",

        "Saludos": "cours/saludos.html",

        "Saludos y presentaciones": "cours/saludos.html",

        "Los números": "cours/numbers.html",

        "La familia": "cours/family.html"

    };

    if (lessons[lesson]) {

        window.location.href = lessons[lesson];

    } else {

        alert("هاد الدرس غادي يكون متاح قريباً.");

    }

}

