import { pipeline } from "@huggingface/transformers";



class PipelineSingelton {
	static task = 'image-classification'
	static model = 'prithivMLmods/Vit-Mature-Content-Detection'
	static instance = null

	static async getInstance(progress_callback = null) {
		this.instance = 
