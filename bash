git clone https://github.com/handlevault-official/repo-shield.git
cd repo-shield
git mv ". gitignore" .gitignore
git rm bash
git commit -m "Fix .gitignore name, remove stray bash file"
git push
