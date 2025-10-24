#!/bin/bash
cd /home/kavia/workspace/code-generation/browser-based-todo-list-34037-34046/frontend_todo_app
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

