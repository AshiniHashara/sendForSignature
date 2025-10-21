Dropzone.autoDiscover = false;

const myDropzone = new Dropzone("#myDropzone", {
  url: "/upload",
  maxFilesize: 25,
  acceptedFiles: "application/pdf",
  previewsContainer: "#previewContainer",
  previewTemplate: `
    <div class="dz-preview dz-file-preview">
      <div class="fileBox">
        <div class="documentIcon">
          <div class="fill"></div>
          <span class="pdfText">PDF</span>
        </div>
        <p class="fileName" data-dz-name></p>
        <button class="removeBtn">✖</button>
      </div>
    </div>
  `,
  init: function () {
    const removeAllBtn = document.getElementById("removeAllBtn");

    const updateRemoveAllVisibility = () => {
      removeAllBtn.style.display = this.files.length > 0 ? "inline-block" : "none";
    };

    updateRemoveAllVisibility();

    this.on("uploadprogress", function (file, progress) {
      const preview = file.previewElement;
      const fill = preview.querySelector(".fill");
      if (fill) fill.style.height = progress + "%";
    });

    this.on("addedfile", function(file) {
      updateRemoveAllVisibility();

      const removeBtn = file.previewElement.querySelector(".removeBtn");
      removeBtn.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        myDropzone.removeFile(file);
        updateRemoveAllVisibility();
      });

      const fileBox = file.previewElement.querySelector(".fileBox");
      const tooltip = document.createElement("span");
      tooltip.className = "tooltipText";

      let sizeText = file.size < 1024 * 1024 
                     ? `${(file.size / 1024).toFixed(2)} KB` 
                     : `${(file.size / (1024*1024)).toFixed(2)} MB`;

      tooltip.innerText = `${file.name} (${sizeText})`;
      fileBox.appendChild(tooltip);
    });

    this.on("removedfile", function() {
      updateRemoveAllVisibility();
    });

    this.on("success", function(file) {
      console.log("Upload success:", file.name);
    });

    this.on("error", function(file, message) {
      console.error("Upload error:", message);
    });
  }
});

removeAllBtn.addEventListener("click", function() {
  myDropzone.removeAllFiles(true);
});

const numberDisplay = document.getElementById('number-display');
const upArrow = document.getElementById('up-arrow');
const downArrow = document.getElementById('down-arrow');

    let currentValue = 1; 
    
    function updateDisplay() {
        numberDisplay.textContent = currentValue;
    }

    upArrow.addEventListener('click', () => {
        currentValue++; 
        updateDisplay();
    });

    downArrow.addEventListener('click', () => {
        if (currentValue > 1) {
            currentValue--; 
        }
        updateDisplay();
    });

    updateDisplay();
