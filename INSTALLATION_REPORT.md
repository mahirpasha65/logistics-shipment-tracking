# Installation & Environment Verification Report

**Project:** Logistics Shipment and Delivery Tracking System  
**Operating System:** Windows 11 (x64)  
**Verification Date:** 2026-12-12  

---

## Summary Table

| Application / Tool | Status | Installed Version | Installation Method | Verification Command | Verification Result | Manual Action Required | Log / Evidence File |
|---|---|---|---|---|---|---|---|
| **MySQL Server 8.0** | Already Installed | `8.0.46` (`Win64 on x86_64`) | Pre-installed (`MySQL80` Windows service) | `mysql --version` & `SELECT VERSION()` | Running on port `3306`; `root@localhost` verified | None | [01-installed-versions.txt](project-evidence/terminal/02-dependency-installation/01-installed-versions.txt) |
| **MySQL Workbench** | Already Installed | `8.0` | Pre-installed (`C:\Program Files\MySQL\MySQL Workbench 8.0\`) | Directory & binary inspection | Present & ready for visual DB inspection | Optional: open Workbench for Screenshot 8 if GUI view preferred | [01-schema-and-tables.txt](project-evidence/terminal/03-database-setup/01-schema-and-tables.txt) |
| **Git** | Already Installed | `2.53.0.windows.2` | Pre-installed (`C:\Program Files\Git\cmd\git.exe`) | `git --version` | Verified (`git version 2.53.0.windows.2`) | None | [01-installed-versions.txt](project-evidence/terminal/02-dependency-installation/01-installed-versions.txt) |
| **Visual Studio Code** | Already Installed | `1.150.0` (`x64`) | Pre-installed (`%LOCALAPPDATA%\Programs\Microsoft VS Code\`) | `code --version` | Verified (`1.150.0`) | None | [01-installed-versions.txt](project-evidence/terminal/02-dependency-installation/01-installed-versions.txt) |
| **Eclipse Temurin JDK 21 LTS** | Newly Installed | `21.0.13.1` (`21.0.13.102`) | `winget install --id EclipseAdoptium.Temurin.21.JDK` | `java -version`, `javac -version` | Verified (`openjdk 21.0.13.1`, `JAVA_HOME` configured) | None | [jdk21-install.log](project-evidence/logs/installation/jdk21-install.log) |
| **Apache Maven** | Newly Installed | `3.9.16` | Official binary ZIP (`dlcdn.apache.org`, SHA512 verified) | `mvn -version` | Verified (`Apache Maven 3.9.16`, `MAVEN_HOME` configured) | None | [maven-install.log](project-evidence/logs/installation/maven-install.log) |
| **Node.js (LTS)** | Newly Installed | `v26.15.0` (npm `11.21.3`) | `winget install --id OpenJS.NodeJS.LTS` | `node -v`, `npm.cmd -v` | Verified (`v26.15.0`, compatible with Angular CLI 22) | Note: PowerShell execution policy is `Undefined`; use `npm.cmd` or set `RemoteSigned` if running `npm.ps1` | [nodejs-install.log](project-evidence/logs/installation/nodejs-install.log) |
| **Angular CLI** | Newly Installed | `22.3.1` | `npm.cmd install -g @angular/cli` | `ng.cmd version` | Verified (`Angular CLI : 22.3.1`) | Use `ng.cmd` in PowerShell or enable `RemoteSigned` execution policy | [angular-cli-newman-install.log](project-evidence/logs/installation/angular-cli-newman-install.log) |
| **Bootstrap & Icons (Project)** | Newly Installed | `bootstrap 5.3.9`, `bootstrap-icons 1.13.2` | `npm.cmd install bootstrap bootstrap-icons` in `frontend/` | `ng.cmd build` | Verified in Angular bundle | None | [02-frontend-bootstrap-install.txt](project-evidence/terminal/02-dependency-installation/02-frontend-bootstrap-install.txt) |
| **Postman Desktop** | Newly Installed | `12.40.4` | `winget install --id Postman.Postman` | Binary & version check (`%LOCALAPPDATA%\Postman\Postman.exe`) | Verified (`12.40.4`) | Optional: import `Logistics_API_Postman_Collection.json` into Postman GUI for manual screenshot | [postman-install.log](project-evidence/logs/installation/postman-install.log) |
| **Newman (Postman CLI)** | Newly Installed | `6.2.3` | `npm.cmd install -g newman` | `newman.cmd --version` | Verified (`6.2.3`) and executed full API suite | None | [angular-cli-newman-install.log](project-evidence/logs/installation/angular-cli-newman-install.log) |
| **VS Code Extensions** | Newly Installed | Java Pack `0.31.2`, Spring Boot Pack `0.2.2`, Angular `22.3.0` | `code --install-extension ...` | `code --list-extensions` | All extensions installed and verified | None | [vscode-extensions.log](project-evidence/logs/installation/vscode-extensions.log) |

---

## Environment Variables & PATH Configuration

Configured at Windows **User** scope:
- `JAVA_HOME`: `C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot`
- `MAVEN_HOME`: `C:\Users\vatsa\tools\apache-maven-3.9.16`
- `Path` entries added:
  - `%JAVA_HOME%\bin`
  - `C:\Users\vatsa\tools\apache-maven-3.9.16\bin`
  - `C:\Program Files\MySQL\MySQL Server 8.0\bin` (fixed missing `bin` folder reference)
  - `C:\Program Files\nodejs`
  - `%APPDATA%\npm`

## Compatibility Check

- **Angular CLI `22.3.1`** specifies `engines.node: ^22.22.3 || ^24.15.0 || >=26.0.0`.
- **Node.js `26.15.0` LTS** satisfies `>=26.0.0` and builds/serves the Angular application without warnings.
- **Spring Boot `3.5.16`** runs on **Java 21 LTS (`21.0.13.1`)** with **MySQL Connector/J** connecting to **MySQL 8.0.46**.
