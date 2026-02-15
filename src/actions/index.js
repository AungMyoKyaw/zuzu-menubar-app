import * as knayi from "knayi-myscript";
import copy from "copy-to-clipboard";

const electron = window.require("electron");
const { ipcRenderer } = electron;

export const OPTION = "OPTION";
export const OPTIONCHANGE = "OPTIONCHANGE";
export const TEXTCHANGE = "TEXTCHANGE";
export const CONVERTING = "CONVERTING";
export const CONVERTED = "CONVERTED";
export const COPYTOCLIPBOARD = "COPYTOCLIPBOARD";
export const HIDEMESSAGE = "HIDEMESSAGE";

const startConverting = () => ({
	type: CONVERTING
});

const receiveConverted = text => ({
	type: CONVERTED,
	text
});

const copyText = () => ({
	type: COPYTOCLIPBOARD
});

export const hideMessage = () => ({
	type: HIDEMESSAGE
});

const convertText = prevState => dispatch => {
	const {
		text,
		magic,
		uniHeader,
		zgFirst,
		zgHeader,
		copyToClipboard,
		closeWindow,
		showNoti
	} = prevState;

	let convertedText = text;
	let encoding;

	try {
		encoding = knayi.fontDetect(text);
	} catch (e) {
		encoding = "";
	}

	dispatch(startConverting());

	if (magic) {
		switch (encoding) {
			case "zawgyi": {
				const zgText = text;
				const uniText = knayi.fontConvert(text, "unicode");
				convertedText = `${zgHeader}\n${zgText}\n${uniHeader}\n${uniText}`;
				break;
			}
			case "unicode": {
				const uniText = text;
				const zgText = knayi.fontConvert(text, "zawgyi");
				if (zgFirst) {
					convertedText = `${zgHeader}\n${zgText}\n${uniHeader}\n${uniText}`;
				} else {
					convertedText = `${uniHeader}\n${uniText}\n${zgHeader}\n${zgText}`;
				}
				break;
			}
			default:
				break;
		}
	} else {
		switch (encoding) {
			case "zawgyi":
				convertedText = knayi.fontConvert(text, "unicode");
				break;
			case "unicode":
				convertedText = knayi.fontConvert(text, "zawgyi");
				break;
			default:
				break;
		}
	}

	dispatch(receiveConverted(convertedText));

	if (copyToClipboard) {
		copy(convertedText);
		dispatch(copyText());
	}

	if (closeWindow) {
		ipcRenderer.send("hideWindow");
	}

	if (showNoti) {
		const message = copyToClipboard
			? "SUCCESSFULLY COPIED TO CLIPBOARD."
			: "SUCCESSFULLY CONVERTED";
		ipcRenderer.send("showNoti", message);
	}
};

const shouldConvert = state => {
	const { isConverting, isSaving, text } = state;
	return !(isConverting || isSaving || text === "");
};

export const getOption = option => ({
	type: OPTION,
	option
});

export const optionChange = option => (dispatch, getState) => {
	const options = {
		...getState(),
		...option
	};
	delete options.text;

	try {
		window.localStorage.setItem("zuzu", JSON.stringify(options));
	} catch (e) {
		// Silently fail if localStorage is not available
	}

	dispatch({
		type: OPTIONCHANGE,
		option
	});
};

export const textChange = text => ({
	type: TEXTCHANGE,
	text
});

export const convertIfNeeded = () => (dispatch, getState) => {
	if (shouldConvert(getState())) {
		dispatch(convertText(getState()));
	}
};
