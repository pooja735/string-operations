function performStringOperations() {
            const name = document.getElementById('name').value;
            const address = document.getElementById('address').value;
            
            if (!name || !address) {
                alert('Please fill in both Name and Address fields!');
                return;
            }
            
            const resultContent = document.getElementById('resultContent');
            const resultsDiv = document.getElementById('results');
            
            // Clear previous results
            resultContent.innerHTML = '';
            
            // String operations
            const operations = [
                {
                    title: 'Original Values',
                    result: `Name: "${name}", Address: "${address}"`
                },
                {
                    title: 'Length',
                    result: `Name length: ${name.length}, Address length: ${address.length}`
                },
                {
                    title: 'Uppercase',
                    result: `Name: "${name.toUpperCase()}", Address: "${address.toUpperCase()}"`
                },
                {
                    title: 'Lowercase',
                    result: `Name: "${name.toLowerCase()}", Address: "${address.toLowerCase()}"`
                },
                {
                    title: 'First Character',
                    result: `Name: "${name.charAt(0)}", Address: "${address.charAt(0)}"`
                },
                {
                    title: 'Last Character',
                    result: `Name: "${name.charAt(name.length-1)}", Address: "${address.charAt(address.length-1)}"`
                },
                {
                    title: 'Reversed',
                    result: `Name: "${name.split('').reverse().join('')}", Address: "${address.split('').reverse().join('')}"`
                },
                {
                    title: 'Substring (first 3 characters)',
                    result: `Name: "${name.substring(0, 3)}", Address: "${address.substring(0, 3)}"`
                },
                {
                    title: 'Index of first vowel (a, e, i, o, u)',
                    result: `Name: ${findFirstVowelIndex(name)}, Address: ${findFirstVowelIndex(address)}`
                },
                {
                    title: 'Replace spaces with underscores',
                    result: `Name: "${name.replace(/ /g, '_')}", Address: "${address.replace(/ /g, '_')}"`
                },
                {
                    title: 'Word count',
                    result: `Name: ${name.trim().split(/\s+/).length} words, Address: ${address.trim().split(/\s+/).length} words`
                },
                {
                    title: 'Concatenated',
                    result: `"${name} lives at ${address}"`
                }
            ];
            
            operations.forEach(op => {
                const div = document.createElement('div');
                div.className = 'result-item';
                div.innerHTML = `<strong>${op.title}:</strong> ${op.result}`;
                resultContent.appendChild(div);
            });
            
            resultsDiv.style.display = 'block';
        }
        
        function findFirstVowelIndex(str) {
            const vowels = 'aeiouAEIOU';
            for (let i = 0; i < str.length; i++) {
                if (vowels.includes(str[i])) {
                    return i;
                }
            }
            return -1;
        }
        
        function clearResults() {
            document.getElementById('results').style.display = 'none';
            document.getElementById('name').value = '';
            document.getElementById('address').value = '';
        }