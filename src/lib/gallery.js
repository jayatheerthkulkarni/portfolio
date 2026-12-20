const RECENT_FEATURED_FILES = new Set([
	"b7f898557e1756ecba3f67bef03992595c1e852113ab4e8794ee834739eec6dc.jpeg",
	"be1b62c07bcf67445a97dfde506f3d84a41144e85969f3a3a15fc92f7253ceee.jpeg",
	"3017827b779f53b0a413f756d0bd86f29b451e330cded0355396d1cdc841ba9a.jpeg",
	"d2fdde2505d44eb1cc54d5e0514a7b589a79855c3e64e8312872fea248374db6.jpeg",
	"d02d8886b206a08e1f95e2124ca8299c486426adc2b29b297aad890a29593359.jpeg",
	"503ace1eb5cea2bd65e8157fa079f81b7a9635a821102e8cc4b15141468f05c3.jpeg",
	"f27c9ff115a0975637c0336364efaa26a4ef03021a1218ee16d46170d9e06070.jpeg",
	"18a496d010dd96786bf77b7b9878726444205ad652555912043cc6761c5abd85.jpeg",
	"a77ff38bfebc0d3db2d6c4ec5d0123ec089c23ab49c5b48ddcf51ab92b888ea1.jpeg",
	"afd9f70bc1cd7e0a74bff1b0a16fc95d82d4e8f9fc70b5cf86cda4eeefee7dd1.jpeg",
	"fdeb1fa667de327b740b1c4ad18c05bde555f424f8f53ae893fb078e70dfa636.jpeg",
	"c2931bb319e70eeed0386cf7e8c3df7613ae4c26145d025370b439de61ca651f.jpeg",
	"973900e76c8479df7e60bd25b6bfeca000cec631ac8adfd79563b3e8ff3b2344.jpeg",
	"41cb7386134e2a4f088b92e05e75256a45f20ed953b656cb8e7fd4047885d8d7.jpeg",
]);

function shuffleArray(items) {
	const copy = [...items];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

/**
 * Returns gallery image paths with recent WhatsApp uploads surfaced first
 * (shuffled among themselves), followed by the remaining archive (also shuffled).
 */
export function getOrderedGalleryImages(globResult) {
	const paths = Object.keys(globResult).map((path) =>
		path.replace(/^\/public/, "").replace(/\?url$/, "")
	);

	const recent = [];
	const archive = [];

	for (const p of paths) {
		const filename = p.split("/").pop();
		if (RECENT_FEATURED_FILES.has(filename)) {
			recent.push(p);
		} else {
			archive.push(p);
		}
	}

	return [...shuffleArray(recent), ...shuffleArray(archive)];
}

export function getCleanFilename(path) {
	const parts = path.split("/");
	const filenameWithExt = parts[parts.length - 1];
	const filename = filenameWithExt.split(".")[0];
	return filename
		.replace(/[-_]/g, " ")
		.replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getImageCredit(path) {
	const parts = path.split("/");
	const galleryIndex = parts.indexOf("gallery");
	if (galleryIndex !== -1 && parts.length > galleryIndex + 2) {
		const folderName = parts[galleryIndex + 1];
		return folderName.charAt(0).toUpperCase() + folderName.slice(1);
	}
	return null;
}
