/* ==========================================================================
   Formular-Versand – HIER wird später angeschlossen.
   --------------------------------------------------------------------------
   Beide Formulare (Kontaktanfrage, Bewerbung) laufen über RoehrForms.send().

   Variante A (empfohlen, PHP-Hosting): ENDPOINT auf "assets/php/senden.php"
     setzen und dort die Empfängeradressen eintragen.
   Variante B (Formular-Dienst / eigener Server): ENDPOINT auf dessen URL setzen.

   Solange ENDPOINT null ist, läuft der Entwurfsmodus: Es wird nichts
   versendet, die Daten erscheinen nur in der Browser-Konsole.
   ========================================================================== */
(function () {
  "use strict";

  var ENDPOINT = null; // z. B. "assets/php/senden.php"

  window.RoehrForms = {
    send: function (formName, formData) {
      formData.append("_form", formName);

      if (!ENDPOINT) {
        var preview = {};
        formData.forEach(function (v, k) { preview[k] = v instanceof File ? v.name + " (" + v.size + " Bytes)" : v; });
        console.info("[Entwurf] Formular „" + formName + "“ würde gesendet:", preview);
        return new Promise(function (resolve) { setTimeout(resolve, 600); });
      }

      return fetch(ENDPOINT, { method: "POST", body: formData, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json().catch(function () { return {}; });
        })
        .then(function (json) {
          if (json && json.ok === false) throw new Error(json.error || "Versand fehlgeschlagen");
          return json;
        });
    }
  };
})();
