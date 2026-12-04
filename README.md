# DCR Quarto revealjs template

[quarto](https://quarto.org) revealjs extension for DCR.

THIS IS IN DEVELOPMENT

### Installing the extension

To install, type the following into the terminal and accept to install

```
quarto install extension dcr-unibe-ch/quarto@pres
```

### Using the template

Once installed, you can create a new directory with all necessary files via the following command 

```
quarto use template dcr-unibe-ch/quarto@pres
```

It will ask if you trust the author of the template (hopefully you do...), and then for a directory name. Type the path relative to your current location.

### Adding a second logo

The DCR logo is always shown in the top right. To add another logo in the top left, set `logo-left` in the YAML header to the path of your image

```
format: ctupres-revealjs
logo-left: path/to/logo.png
```

The SCTO logo is included with the extension. After installation,
use `logo-left: _extensions/dcr-unibe-ch/ctupres/SCTO-logo.png`.
Most image formats work such as PNG, JPEG, SVG, but not PDF, EPS or TIFF. 
Whitespace around the image is cropped automatically. For very wide logos,
there is an optional argument to increase the width e.g., `logo-left-width: 35vh`. 
The logo cannot be taller than the DCR logo on the right of the page.

### Acknowledgements

- [Beatriz Milz](https://github.com/beatrizmilz) and the R-ladies template, which was modified to create this template
- [Quarto documentation](https://quarto.org/docs/extensions/formats.html)
