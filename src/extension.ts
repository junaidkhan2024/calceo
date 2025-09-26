// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "calceo" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('calceo.helloWorld', () => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		vscode.window.showInformationMessage('Dekhte hai kya hota to jaldi se jaldi');
	});

	context.subscriptions.push(disposable);

	async function getTwoNumbers(): Promise<{ a: number; b: number } | undefined> {
		const aInput = await vscode.window.showInputBox({
			prompt: 'Enter first number',
			validateInput: (val) => isNaN(Number(val)) ? 'Please enter a valid number' : undefined
		});
		if (aInput === undefined) { return undefined; }

		const bInput = await vscode.window.showInputBox({
			prompt: 'Enter second number',
			validateInput: (val) => isNaN(Number(val)) ? 'Please enter a valid number' : undefined
		});
		if (bInput === undefined) { return undefined; }

		return { a: Number(aInput), b: Number(bInput) };
	}

	const addNumbers = vscode.commands.registerCommand('calceo.addNumbers', async () => {
		console.log('[calceo.addNumbers] invoked');
		const nums = await getTwoNumbers();
		if (!nums) { return; }
		const sum = nums.a + nums.b;
		console.log('[calceo.addNumbers] sum=', sum);
		vscode.window.showInformationMessage(`Sum: ${sum}`);
	});

	context.subscriptions.push(addNumbers);

	const subtractNumbers = vscode.commands.registerCommand('calceo.subtractNumbers', async () => {
		const nums = await getTwoNumbers();
		if (!nums) { return; }
		const result = nums.a - nums.b;
		vscode.window.showInformationMessage(`Difference: ${result}`);
	});
	context.subscriptions.push(subtractNumbers);

	const multiplyNumbers = vscode.commands.registerCommand('calceo.multiplyNumbers', async () => {
		const nums = await getTwoNumbers();
		if (!nums) { return; }
		const result = nums.a * nums.b;
		vscode.window.showInformationMessage(`Product: ${result}`);
	});
	context.subscriptions.push(multiplyNumbers);

	const divideNumbers = vscode.commands.registerCommand('calceo.divideNumbers', async () => {
		const nums = await getTwoNumbers();
		if (!nums) { return; }
		if (nums.b === 0) {
			vscode.window.showErrorMessage('Cannot divide by zero');
			return;
		}
		const result = nums.a / nums.b;
		vscode.window.showInformationMessage(`Quotient: ${result}`);
	});
	context.subscriptions.push(divideNumbers);
}

// This method is called when your extension is deactivated
export function deactivate() {}
